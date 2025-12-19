import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  getHyperliquidAvailableSymbols,
  getHyperliquidWatchlist,
  updateHyperliquidWatchlist,
} from '@/lib/api'
import type { HyperliquidSymbolMeta } from '@/lib/api'
import { formatDateTime } from '@/lib/dateTime'

interface StrategyConfig {
  price_threshold: number
  interval_seconds: number
  enabled: boolean
  last_trigger_at?: string | null
  signal_pool_id?: number | null
  signal_pool_name?: string | null
}

interface SignalPool {
  id: number
  pool_name: string
  signal_ids: number[]
  symbols: string[]
  enabled: boolean
  logic?: string
}

interface GlobalSamplingConfig {
  sampling_interval: number
}

interface StrategyPanelProps {
  accountId: number
  accountName: string
  refreshKey?: number
  accounts?: Array<{ id: number; name: string; model?: string | null }>
  onAccountChange?: (accountId: number) => void
  accountsLoading?: boolean
}

// Use formatDateTime from @/lib/dateTime
function formatTimestamp(value?: string | null): string {
  if (!value) return 'No executions yet'
  return formatDateTime(value, { style: 'short' })
}

export default function StrategyPanel({
  accountId,
  accountName,
  refreshKey,
  accounts,
  onAccountChange,
  accountsLoading = false,
}: StrategyPanelProps) {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Trader-specific settings
  const [priceThreshold, setPriceThreshold] = useState<string>('1.0')
  const [triggerInterval, setTriggerInterval] = useState<string>('150')
  const [enabled, setEnabled] = useState<boolean>(true)
  const [lastTriggerAt, setLastTriggerAt] = useState<string | null>(null)
  const [signalPoolId, setSignalPoolId] = useState<number | null>(null)
  const [signalPools, setSignalPools] = useState<SignalPool[]>([])

  // Global settings
  const [samplingInterval, setSamplingInterval] = useState<string>('18')
  const [availableWatchlistSymbols, setAvailableWatchlistSymbols] = useState<HyperliquidSymbolMeta[]>([])
  const [watchlistSymbols, setWatchlistSymbols] = useState<string[]>([])
  const [watchlistLoading, setWatchlistLoading] = useState(true)
  const [watchlistSaving, setWatchlistSaving] = useState(false)
  const [watchlistError, setWatchlistError] = useState<string | null>(null)
  const [watchlistSuccess, setWatchlistSuccess] = useState<string | null>(null)
  const [maxWatchlistSymbols, setMaxWatchlistSymbols] = useState<number>(10)

  const resetMessages = useCallback(() => {
    setError(null)
    setSuccess(null)
  }, [])

  const resetWatchlistMessages = useCallback(() => {
    setWatchlistError(null)
    setWatchlistSuccess(null)
  }, [])

  const fetchStrategy = useCallback(async () => {
    setLoading(true)
    resetMessages()
    try {
      // Fetch trader-specific config and signal pools in parallel
      const [strategyResponse, signalsResponse, globalResponse] = await Promise.all([
        fetch(`/api/account/${accountId}/strategy`),
        fetch('/api/signals'),
        fetch('/api/config/global-sampling'),
      ])

      if (strategyResponse.ok) {
        const strategy: StrategyConfig = await strategyResponse.json()
        setPriceThreshold((strategy.price_threshold ?? 1.0).toString())
        setTriggerInterval((strategy.interval_seconds ?? 150).toString())
        setEnabled(strategy.enabled)
        setLastTriggerAt(strategy.last_trigger_at ?? null)
        setSignalPoolId(strategy.signal_pool_id ?? null)
      }

      if (signalsResponse.ok) {
        const data = await signalsResponse.json()
        const pools: SignalPool[] = data.pools || []
        // Only show enabled signal pools
        setSignalPools(pools.filter((p) => p.enabled))
      }

      if (globalResponse.ok) {
        const globalConfig: GlobalSamplingConfig = await globalResponse.json()
        setSamplingInterval((globalConfig.sampling_interval ?? 18).toString())
      }
    } catch (err) {
      console.error('Failed to load strategy config', err)
      setError(err instanceof Error ? err.message : '无法加载策略配置。')
    } finally {
      setLoading(false)
    }
  }, [accountId, resetMessages])

  const fetchWatchlistConfig = useCallback(async () => {
    resetWatchlistMessages()
    setWatchlistLoading(true)
    try {
      const [available, watchlist] = await Promise.all([
        getHyperliquidAvailableSymbols(),
        getHyperliquidWatchlist(),
      ])
      setAvailableWatchlistSymbols(available.symbols || [])
      setMaxWatchlistSymbols(watchlist.max_symbols ?? available.max_symbols ?? 10)
      setWatchlistSymbols(watchlist.symbols || [])
    } catch (err) {
      console.error('Failed to load Hyperliquid watchlist', err)
      setWatchlistError(err instanceof Error ? err.message : '无法加载Hyperliquid观察列表。')
    } finally {
      setWatchlistLoading(false)
    }
  }, [resetWatchlistMessages])
  useEffect(() => {
    fetchStrategy()
  }, [fetchStrategy, refreshKey])

  useEffect(() => {
    fetchWatchlistConfig()
  }, [fetchWatchlistConfig, refreshKey])

  const accountOptions = useMemo(() => {
    if (!accounts || accounts.length === 0) return []
    return accounts.map((account) => ({
      value: account.id.toString(),
      label: `${account.name}${account.model ? ` (${account.model})` : ''}`,
    }))
  }, [accounts])

  const selectedAccountLabel = useMemo(() => {
    const match = accountOptions.find((option) => option.value === accountId.toString())
    return match?.label ?? accountName
  }, [accountOptions, accountId, accountName])

  const watchlistCount = watchlistSymbols.length

  useEffect(() => {
    resetMessages()
  }, [accountId, resetMessages])

  const toggleWatchlistSymbol = useCallback(
    (symbol: string) => {
      const symbolUpper = symbol.toUpperCase()
      resetWatchlistMessages()
      setWatchlistSymbols((prev) => {
        if (prev.includes(symbolUpper)) {
          return prev.filter((entry) => entry !== symbolUpper)
        }
        if (prev.length >= maxWatchlistSymbols) {
          setWatchlistError(`您最多可以监控${maxWatchlistSymbols}个交易对。`)
          return prev
        }
        return [...prev, symbolUpper]
      })
    },
    [maxWatchlistSymbols, resetWatchlistMessages]
  )

  const handleSaveWatchlist = useCallback(async () => {
    resetWatchlistMessages()
    if (watchlistSymbols.length < 1) {
      setWatchlistError('At least one symbol must be selected.')
      return
    }
    try {
      setWatchlistSaving(true)
      const response = await updateHyperliquidWatchlist(watchlistSymbols)
      setWatchlistSymbols(response.symbols || [])
      setMaxWatchlistSymbols(response.max_symbols ?? maxWatchlistSymbols)
      setWatchlistSuccess('观察列表已成功更新。')
    } catch (err) {
      console.error('Failed to update Hyperliquid watchlist', err)
      setWatchlistError(err instanceof Error ? err.message : '更新Hyperliquid观察列表失败。')
    } finally {
      setWatchlistSaving(false)
    }
  }, [watchlistSymbols, maxWatchlistSymbols, resetWatchlistMessages])

  const handleSaveTrader = useCallback(async () => {
    resetMessages()

    const threshold = parseFloat(priceThreshold)
    const interval = parseInt(triggerInterval)

    if (!Number.isFinite(threshold) || threshold <= 0) {
      setError('价格阈值必须是正数。')
      return
    }

    if (!Number.isInteger(interval) || interval <= 0) {
      setError('触发间隔必须是正整数。')
      return
    }

    try {
      setSaving(true)
      const payload = {
        price_threshold: threshold,
        interval_seconds: interval,
        enabled: enabled,
        trigger_mode: "unified",
        tick_batch_size: 1,
        signal_pool_id: signalPoolId,
      }
      console.log('Frontend saving payload:', payload)
      const response = await fetch(`/api/account/${accountId}/strategy`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error('保存交易员配置失败')
      }

      const result: StrategyConfig = await response.json()
      setPriceThreshold((result.price_threshold ?? 1.0).toString())
      setTriggerInterval((result.interval_seconds ?? 150).toString())
      setEnabled(result.enabled)
      setLastTriggerAt(result.last_trigger_at ?? null)
      setSignalPoolId(result.signal_pool_id ?? null)

      setSuccess('交易员配置已成功保存。')
    } catch (err) {
      console.error('Failed to update trader config', err)
      setError(err instanceof Error ? err.message : '保存交易员配置失败。')
    } finally {
      setSaving(false)
    }
  }, [accountId, priceThreshold, triggerInterval, enabled, signalPoolId, resetMessages])

  const handleSaveGlobal = useCallback(async () => {
    resetMessages()

    const interval = parseInt(samplingInterval)

    if (!Number.isInteger(interval) || interval <= 0) {
      setError('采样间隔必须是正整数。')
      return
    }

    try {
      setSaving(true)
      const response = await fetch('/api/config/global-sampling', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sampling_interval: interval,
        }),
      })

      if (!response.ok) {
        throw new Error('保存全局配置失败')
      }

      const result: GlobalSamplingConfig = await response.json()
      setSamplingInterval((result.sampling_interval ?? 18).toString())

      setSuccess('全局配置已成功保存。')
    } catch (err) {
      console.error('Failed to update global config', err)
      setError(err instanceof Error ? err.message : '保存全局配置失败。')
    } finally {
      setSaving(false)
    }
  }, [samplingInterval, resetMessages])

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>策略配置</CardTitle>
        <CardDescription>配置触发参数和Hyperliquid观察列表</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <Tabs defaultValue="strategy" className="flex flex-col h-full">
          <TabsList className="grid grid-cols-3 max-w-2xl mb-4">
            <TabsTrigger value="strategy">AI策略</TabsTrigger>
            <TabsTrigger value="watchlist">交易对观察列表</TabsTrigger>
            <TabsTrigger value="global">全局配置</TabsTrigger>
          </TabsList>
          <TabsContent value="strategy" className="flex-1 overflow-y-auto space-y-6">
            {loading ? (
              <div className="text-sm text-muted-foreground">正在加载策略…</div>
            ) : (
              <>
            {/* Trader Selection */}
            <section className="space-y-2">
              <div className="text-xs text-muted-foreground uppercase tracking-wide">选择交易员</div>
              {accountOptions.length > 0 ? (
                <Select
                  value={accountId.toString()}
                  onValueChange={(value) => {
                    const nextId = Number(value)
                    if (!Number.isFinite(nextId) || nextId === accountId) {
                      return
                    }
                    resetMessages()
                    onAccountChange?.(nextId)
                  }}
                  disabled={accountsLoading}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={accountsLoading ? '正在加载交易员…' : '选择AI交易员'} />
                  </SelectTrigger>
                  <SelectContent>
                    {accountOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm text-muted-foreground">{accountName}</div>
              )}
            </section>

            {/* Trader Configuration */}
            <Card className="border-muted">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col space-y-1.5">
                    <CardTitle className="text-base">交易员配置</CardTitle>
                    <CardDescription className="text-xs">{selectedAccountLabel}的设置</CardDescription>
                  </div>
                  <div className="flex flex-col space-y-1">
                    {error && <div className="text-sm text-destructive">{error}</div>}
                    {success && <div className="text-sm text-green-500">{success}</div>}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <section className="space-y-2">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">信号池</div>
                  <Select
                    value={signalPoolId?.toString() ?? 'none'}
                    onValueChange={(value) => {
                      setSignalPoolId(value === 'none' ? null : parseInt(value))
                      resetMessages()
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="选择信号池（可选）" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">无信号池（仅定时触发）</SelectItem>
                      {signalPools.map((pool) => (
                        <SelectItem key={pool.id} value={pool.id.toString()}>
                          {pool.pool_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    {signalPoolId
                      ? '当信号池条件满足时触发'
                      : '仅使用定时间隔触发'}
                  </p>
                </section>

                <section className="space-y-2">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">触发间隔（秒）</div>
                  <Input
                    type="number"
                    min={30}
                    step={30}
                    value={triggerInterval}
                    onChange={(event) => {
                      setTriggerInterval(event.target.value)
                      resetMessages()
                    }}
                  />
                  <p className="text-xs text-muted-foreground">两次触发之间的最大时间（默认：150秒）</p>
                </section>

                <section className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">策略状态</div>
                      <p className="text-xs text-muted-foreground">{enabled ? '已启用：策略响应信号和定时触发。' : '已禁用：策略不会自动交易。'}</p>
                    </div>
                    <label className="inline-flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(event) => {
                          setEnabled(event.target.checked)
                          resetMessages()
                        }}
                        className="h-4 w-4"
                      />
                      {enabled ? '已启用' : '已禁用'}
                    </label>
                  </div>
                </section>

                <section className="space-y-1 text-sm">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">最后触发</div>
                  <div className="text-xs">{formatTimestamp(lastTriggerAt)}</div>
                </section>

                <Button onClick={handleSaveTrader} disabled={saving} className="w-full">
                  {saving ? '保存中…' : '保存交易员配置'}
                </Button>
              </CardContent>
            </Card>

              </>
            )}
          </TabsContent>
          <TabsContent value="watchlist" className="flex-1 overflow-y-auto space-y-4">
            {watchlistLoading ? (
              <div className="text-sm text-muted-foreground">正在加载观察列表…</div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                  <span>配置要监控的Hyperliquid交易对</span>
                  <span className="text-foreground font-semibold">
                    {watchlistCount} / {maxWatchlistSymbols}
                  </span>
                </div>
                {watchlistError && <div className="text-sm text-destructive">{watchlistError}</div>}
                {watchlistSuccess && <div className="text-sm text-emerald-600">{watchlistSuccess}</div>}
                {availableWatchlistSymbols.length === 0 ? (
                  <div className="text-sm text-muted-foreground">无可用交易对。</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {availableWatchlistSymbols.map((symbol) => {
                      const active = watchlistSymbols.includes(symbol.symbol)
                      return (
                        <button
                          type="button"
                          key={symbol.symbol}
                          onClick={() => toggleWatchlistSymbol(symbol.symbol)}
                          className={`border rounded-md p-3 text-left transition-colors ${
                            active ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-foreground'
                          }`}
                        >
                          <div className="text-base font-semibold">{symbol.symbol}</div>
                          <div className="text-[11px] text-muted-foreground">
                            {symbol.name || '未命名'}
                          </div>
                          {symbol.type && (
                            <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{symbol.type}</div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
                <Button
                  onClick={handleSaveWatchlist}
                  disabled={watchlistSaving || watchlistLoading}
                  className="self-start"
                >
                  {watchlistSaving ? '保存中…' : '保存观察列表'}
                </Button>
              </div>
            )}
          </TabsContent>
          <TabsContent value="global" className="flex-1 overflow-y-auto space-y-4">
            {loading ? (
              <div className="text-sm text-muted-foreground">正在加载配置…</div>
            ) : (
              <Card className="border-muted">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">全局配置</CardTitle>
                  <CardDescription className="text-xs">影响所有交易员的设置</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <section className="space-y-2">
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">采样间隔（秒）</div>
                    <Input
                      type="number"
                      min={5}
                      max={60}
                      step={1}
                      value={samplingInterval}
                      onChange={(event) => {
                        setSamplingInterval(event.target.value)
                        resetMessages()
                      }}
                    />
                    <p className="text-xs text-muted-foreground">价格采样频率（默认：18秒）</p>
                  </section>

                  {error && <div className="text-sm text-destructive">{error}</div>}
                  {success && <div className="text-sm text-green-500">{success}</div>}

                  <Button onClick={handleSaveGlobal} disabled={saving} className="w-full">
                    {saving ? '保存中…' : '保存全局设置'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
