import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-hot-toast'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  getPromptTemplates,
  updatePromptTemplate,
  upsertPromptBinding,
  deletePromptBinding,
  getAccounts,
  createPromptTemplate,
  copyPromptTemplate,
  deletePromptTemplate,
  updatePromptTemplateName,
  getVariablesReference,
  PromptTemplate,
  PromptBinding,
  TradingAccount,
} from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import PromptPreviewDialog from './PromptPreviewDialog'
import AiPromptChatModal from './AiPromptChatModal'
import PremiumRequiredModal from '@/components/ui/PremiumRequiredModal'

interface BindingFormState {
  id?: number
  accountId?: number
  promptTemplateId?: number
}

const DEFAULT_BINDING_FORM: BindingFormState = {
  accountId: undefined,
  promptTemplateId: undefined,
}

export default function PromptManager() {
  const [templates, setTemplates] = useState<PromptTemplate[]>([])
  const [bindings, setBindings] = useState<PromptBinding[]>([])
  const [accounts, setAccounts] = useState<TradingAccount[]>([])
  const [accountsLoading, setAccountsLoading] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [templateDraft, setTemplateDraft] = useState<string>('')
  const [nameDraft, setNameDraft] = useState<string>('')
  const [descriptionDraft, setDescriptionDraft] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [bindingSaving, setBindingSaving] = useState(false)
  const [bindingForm, setBindingForm] = useState<BindingFormState>(DEFAULT_BINDING_FORM)
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false)

  // New template dialog
  const [newTemplateDialogOpen, setNewTemplateDialogOpen] = useState(false)
  const [newTemplateName, setNewTemplateName] = useState('')
  const [newTemplateDescription, setNewTemplateDescription] = useState('')
  const [creating, setCreating] = useState(false)

  // Copy template dialog
  const [copyDialogOpen, setCopyDialogOpen] = useState(false)
  const [copyName, setCopyName] = useState('')
  const [copying, setCopying] = useState(false)

  // AI Prompt Chat Modal
  const [aiChatModalOpen, setAiChatModalOpen] = useState(false)

  // Premium Modal
  const [premiumModalOpen, setPremiumModalOpen] = useState(false)

  // Variables Reference Modal
  const [variablesRefModalOpen, setVariablesRefModalOpen] = useState(false)
  const [variablesRefContent, setVariablesRefContent] = useState<string>('')
  const [variablesRefLoading, setVariablesRefLoading] = useState(false)

  // Auth context
  const { user, membership } = useAuth()

  const selectedTemplate = useMemo(
    () => templates.find((tpl) => tpl.id === selectedId) || null,
    [templates, selectedId],
  )

  const loadTemplates = async () => {
    setLoading(true)
    try {
      const data = await getPromptTemplates()
      setTemplates(data.templates)
      setBindings(data.bindings)

      if (!selectedId && data.templates.length > 0) {
        const first = data.templates[0]
        setSelectedId(first.id)
        setTemplateDraft(first.templateText)
        setNameDraft(first.name)
        setDescriptionDraft(first.description ?? '')
      } else if (selectedId) {
        const tpl = data.templates.find((item) => item.id === selectedId)
        if (tpl) {
          setTemplateDraft(tpl.templateText)
          setNameDraft(tpl.name)
          setDescriptionDraft(tpl.description ?? '')
        }
      }
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '加载提示词模板失败')
    } finally {
      setLoading(false)
    }
  }

  const loadAccounts = async () => {
    setAccountsLoading(true)
    try {
      const list = await getAccounts()
      setAccounts(list)
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '加载AI交易员失败')
    } finally {
      setAccountsLoading(false)
    }
  }

  useEffect(() => {
    loadTemplates()
    loadAccounts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSelectTemplate = (id: string) => {
    const numId = Number(id)
    setSelectedId(numId)
    const tpl = templates.find((item) => item.id === numId)
    setTemplateDraft(tpl?.templateText ?? '')
    setNameDraft(tpl?.name ?? '')
    setDescriptionDraft(tpl?.description ?? '')
  }

  const handleSaveTemplate = async () => {
    if (!selectedTemplate) return
    setSaving(true)
    try {
      const updated = await updatePromptTemplate(selectedTemplate.key, {
        templateText: templateDraft,
        description: descriptionDraft,
        updatedBy: 'ui',
      })

      // Also update name if changed
      if (nameDraft !== selectedTemplate.name) {
        await updatePromptTemplateName(selectedTemplate.id, {
          name: nameDraft,
          description: descriptionDraft,
          updatedBy: 'ui',
        })
      }

      setTemplates((prev) =>
        prev.map((tpl) =>
          tpl.id === selectedTemplate.id
            ? { ...tpl, ...updated, name: nameDraft, description: descriptionDraft }
            : tpl,
        ),
      )
      toast.success('提示词模板已保存')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '保存提示词模板失败')
    } finally {
      setSaving(false)
    }
  }

  const handleCreateTemplate = async () => {
    if (!newTemplateName.trim()) {
      toast.error('请输入模板名称')
      return
    }

    setCreating(true)
    try {
      const created = await createPromptTemplate({
        name: newTemplateName,
        description: newTemplateDescription,
        createdBy: 'ui',
      })

      setTemplates((prev) => [created, ...prev])
      setSelectedId(created.id)
      setTemplateDraft(created.templateText)
      setNameDraft(created.name)
      setDescriptionDraft(created.description ?? '')

      setNewTemplateDialogOpen(false)
      setNewTemplateName('')
      setNewTemplateDescription('')
      toast.success('模板已创建')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '创建模板失败')
    } finally {
      setCreating(false)
    }
  }

  const handleCopyTemplate = async () => {
    if (!selectedTemplate) return

    setCopying(true)
    try {
      const copied = await copyPromptTemplate(selectedTemplate.id, {
        newName: copyName || undefined,
        createdBy: 'ui',
      })

      setTemplates((prev) => [copied, ...prev])
      setSelectedId(copied.id)
      setTemplateDraft(copied.templateText)
      setNameDraft(copied.name)
      setDescriptionDraft(copied.description ?? '')

      setCopyDialogOpen(false)
      setCopyName('')
      toast.success('模板已复制')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '复制模板失败')
    } finally {
      setCopying(false)
    }
  }

  const handleDeleteTemplate = async () => {
    if (!selectedTemplate) return

    if (selectedTemplate.isSystem === 'true') {
      toast.error('无法删除系统模板')
      return
    }

    if (!confirm(`Delete template "${selectedTemplate.name}"?`)) {
      return
    }

    try {
      await deletePromptTemplate(selectedTemplate.id)
      setTemplates((prev) => prev.filter((tpl) => tpl.id !== selectedTemplate.id))

      // Select first available template
      const remaining = templates.filter((tpl) => tpl.id !== selectedTemplate.id)
      if (remaining.length > 0) {
        setSelectedId(remaining[0].id)
        setTemplateDraft(remaining[0].templateText)
        setNameDraft(remaining[0].name)
        setDescriptionDraft(remaining[0].description ?? '')
      } else {
        setSelectedId(null)
        setTemplateDraft('')
        setNameDraft('')
        setDescriptionDraft('')
      }

      toast.success('模板已删除')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '删除模板失败')
    }
  }

  const handleBindingSubmit = async () => {
    if (!bindingForm.accountId) {
      toast.error('请选择AI交易员')
      return
    }
    if (!bindingForm.promptTemplateId) {
      toast.error('请选择提示词模板')
      return
    }

    setBindingSaving(true)
    try {
      const payload = await upsertPromptBinding({
        id: bindingForm.id,
        accountId: bindingForm.accountId,
        promptTemplateId: bindingForm.promptTemplateId,
        updatedBy: 'ui',
      })

      setBindings((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === payload.id)
        if (existingIndex !== -1) {
          const next = [...prev]
          next[existingIndex] = payload
          return next
        }
        return [...prev, payload].sort((a, b) => a.accountName.localeCompare(b.accountName))
      })
      setBindingForm(DEFAULT_BINDING_FORM)
      toast.success('提示词绑定已保存')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '保存绑定失败')
    } finally {
      setBindingSaving(false)
    }
  }

  const handleDeleteBinding = async (bindingId: number) => {
    try {
      await deletePromptBinding(bindingId)
      setBindings((prev) => prev.filter((item) => item.id !== bindingId))
      toast.success('绑定已删除')
    } catch (err) {
      console.error(err)
      toast.error(err instanceof Error ? err.message : '删除绑定失败')
    }
  }

  const handleEditBinding = (binding: PromptBinding) => {
    setBindingForm({
      id: binding.id,
      accountId: binding.accountId,
      promptTemplateId: binding.promptTemplateId,
    })
  }

  const handleAiWriteClick = () => {
    // Check if user is logged in
    if (!user) {
      toast.error('请登录以使用此功能')
      return
    }

    // Check premium status
    if (membership?.status !== 'ACTIVE') {
      setPremiumModalOpen(true)
      return
    }

    // Premium user: open AI generator
    setAiChatModalOpen(true)
  }

  const handleSubscribe = () => {
    setPremiumModalOpen(false)
    window.open('https://www.akooi.com/#pricing-section', '_blank')
  }

  const handleOpenVariablesRef = async () => {
    setVariablesRefModalOpen(true)
    if (!variablesRefContent) {
      setVariablesRefLoading(true)
      try {
        const data = await getVariablesReference()
        setVariablesRefContent(data.content)
      } catch (err) {
        console.error(err)
        toast.error('加载变量参考失败')
      } finally {
        setVariablesRefLoading(false)
      }
    }
  }

  useEffect(() => {
    if (selectedTemplate) {
      setTemplateDraft(selectedTemplate.templateText)
      setNameDraft(selectedTemplate.name)
      setDescriptionDraft(selectedTemplate.description ?? '')
    }
  }, [selectedTemplate])

  const accountOptions = useMemo(() => {
    return accounts
      .filter((account) => account.account_type === 'AI')
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [accounts])

  return (
    <>
      <div className="h-full w-full overflow-hidden flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row gap-4 h-full overflow-hidden">
        {/* LEFT COLUMN - Template Selection + Edit Area */}
        <div className="flex-1 flex flex-col h-full gap-4 overflow-hidden">
          <Card className="flex-1 flex flex-col h-full overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-base">提示词模板编辑器</CardTitle>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleOpenVariablesRef}
                  >
                    📖 变量指南
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setNewTemplateDialogOpen(true)}
                  >
                    ➕ 新建
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setCopyDialogOpen(true)}
                    disabled={!selectedTemplate}
                  >
                    📋 复制
                  </Button>
                  {selectedTemplate && selectedTemplate.isSystem !== 'true' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleDeleteTemplate}
                      className="text-destructive"
                    >
                      🗑️ 删除
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 h-[100%] flex-1 overflow-hidden">
              {/* Template Selection Dropdown */}
              <div>
                <label className="text-xs uppercase text-muted-foreground">模板</label>
                <Select
                  value={selectedId ? String(selectedId) : ''}
                  onValueChange={handleSelectTemplate}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={loading ? '加载中...' : '选择模板'} />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map((tpl) => (
                      <SelectItem key={tpl.id} value={String(tpl.id)}>
                        <div className="flex flex-col items-start">
                          <span className="font-semibold">
                            {tpl.name}
                            {tpl.isSystem === 'true' && (
                              <span className="ml-2 text-xs text-muted-foreground">[系统]</span>
                            )}
                          </span>
                          <span className="text-xs text-muted-foreground">{tpl.key}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Name Input */}
              <div>
                <label className="text-xs uppercase text-muted-foreground">模板名称</label>
                <Input
                  value={nameDraft}
                  onChange={(event) => setNameDraft(event.target.value)}
                  placeholder="模板名称"
                  disabled={!selectedTemplate || saving}
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="text-xs uppercase text-muted-foreground">描述</label>
                <Input
                  value={descriptionDraft}
                  onChange={(event) => setDescriptionDraft(event.target.value)}
                  placeholder="提示词描述"
                  disabled={!selectedTemplate || saving}
                />
              </div>

              {/* Template Text Area */}
              <div className="flex-1 flex flex-col overflow-hidden">
                <label className="text-xs uppercase text-muted-foreground mb-2">模板文本</label>
                <textarea
                  className="flex-1 w-full rounded-md border bg-background p-3 font-mono text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring"
                  value={templateDraft}
                  onChange={(event) => setTemplateDraft(event.target.value)}
                  disabled={!selectedTemplate || saving}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between mt-2 gap-2">
                <div className="flex gap-2">
                  <Button
                    onClick={handleAiWriteClick}
                    disabled={!selectedTemplate || saving}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all"
                  >
                    ✨ AI编写策略提示词
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setPreviewDialogOpen(true)}
                    disabled={!selectedTemplate || saving}
                  >
                    💡 预览填充
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSaveTemplate} disabled={!selectedTemplate || saving}>
                    保存模板
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN - Binding Management */}
        <Card className="flex flex-col w-full lg:w-[40rem] flex-shrink-0 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-base">账户提示词绑定</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-6">
            {/* Bindings Table */}
            <div className="flex-1 overflow-auto">
              <table className="min-w-full text-sm">
                <thead className="text-left text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-4">账户</th>
                    <th className="py-2 pr-4">模型</th>
                    <th className="py-2 pr-4">模板</th>
                    <th className="py-2 pr-4 text-right">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {bindings.map((binding) => (
                    <tr key={binding.id} className="border-t">
                      <td className="py-2 pr-4">{binding.accountName}</td>
                      <td className="py-2 pr-4 text-muted-foreground">
                        {binding.accountModel || '—'}
                      </td>
                      <td className="py-2 pr-4">{binding.promptName}</td>
                      <td className="py-2 pr-4 text-right space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditBinding(binding)}
                        >
                          编辑
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                          onClick={() => handleDeleteBinding(binding.id)}
                        >
                          删除
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {bindings.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-4 text-center text-muted-foreground">
                        未配置提示词绑定。
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Binding Form */}
            <div className="space-y-4 border-t pt-4">
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-xs uppercase text-muted-foreground">
                    AI交易员
                  </label>
                  <Select
                    value={
                      bindingForm.accountId !== undefined ? String(bindingForm.accountId) : ''
                    }
                    onValueChange={(value) =>
                      setBindingForm((prev) => ({
                        ...prev,
                        accountId: Number(value),
                      }))
                    }
                    disabled={accountsLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={accountsLoading ? '加载中...' : '选择'} />
                    </SelectTrigger>
                    <SelectContent>
                      {accountOptions.map((account) => (
                        <SelectItem key={account.id} value={String(account.id)}>
                          {account.name}
                          {account.model ? ` (${account.model})` : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs uppercase text-muted-foreground">模板</label>
                  <Select
                    value={
                      bindingForm.promptTemplateId !== undefined
                        ? String(bindingForm.promptTemplateId)
                        : ''
                    }
                    onValueChange={(value) =>
                      setBindingForm((prev) => ({
                        ...prev,
                        promptTemplateId: Number(value),
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((tpl) => (
                        <SelectItem key={tpl.id} value={String(tpl.id)}>
                          {tpl.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setBindingForm(DEFAULT_BINDING_FORM)}
                  disabled={bindingSaving}
                >
                  重置
                </Button>
                <Button onClick={handleBindingSubmit} disabled={bindingSaving}>
                  保存绑定
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

      {/* Preview Dialog */}
      {selectedTemplate && (
        <PromptPreviewDialog
          open={previewDialogOpen}
          onOpenChange={setPreviewDialogOpen}
          templateKey={selectedTemplate.key}
          templateName={selectedTemplate.name}
          templateText={templateDraft}
        />
      )}

      {/* New Template Dialog */}
      <Dialog open={newTemplateDialogOpen} onOpenChange={setNewTemplateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>创建新模板</DialogTitle>
            <DialogDescription>
              从头创建新的提示词模板。它将使用默认模板内容进行初始化。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">模板名称</label>
              <Input
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="我的自定义模板"
              />
            </div>
            <div>
              <label className="text-sm font-medium">描述（可选）</label>
              <Input
                value={newTemplateDescription}
                onChange={(e) => setNewTemplateDescription(e.target.value)}
                placeholder="此模板的描述"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewTemplateDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleCreateTemplate} disabled={creating}>
              创建
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Copy Template Dialog */}
      <Dialog open={copyDialogOpen} onOpenChange={setCopyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>复制模板</DialogTitle>
            <DialogDescription>
              创建"{selectedTemplate?.name}"的副本。您可以指定新名称或留空以自动生成。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">新名称（可选）</label>
              <Input
                value={copyName}
                onChange={(e) => setCopyName(e.target.value)}
                placeholder={`${selectedTemplate?.name} (副本)`}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCopyDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleCopyTemplate} disabled={copying}>
              复制
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AI Prompt Chat Modal */}
      <AiPromptChatModal
        open={aiChatModalOpen}
        onOpenChange={setAiChatModalOpen}
        accounts={accounts}
        accountsLoading={accountsLoading}
        onApplyPrompt={(promptText) => {
          setTemplateDraft(promptText)
        }}
      />

      {/* Premium Required Modal */}
      <PremiumRequiredModal
        isOpen={premiumModalOpen}
        onClose={() => setPremiumModalOpen(false)}
        onSubscribe={handleSubscribe}
        featureName="AI策略提示词生成器"
        description="让AI通过自然语言对话帮助您编写专业的交易策略提示词。"
      />

      {/* Variables Reference Modal */}
      <Dialog open={variablesRefModalOpen} onOpenChange={setVariablesRefModalOpen}>
        <DialogContent className="max-w-5xl max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>策略变量参考</DialogTitle>
            <DialogDescription>
              提示词模板的所有可用变量
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 flex gap-4 overflow-hidden">
            {/* Left Sidebar - AI Prompt CTA */}
            <div className="w-56 flex-shrink-0">
              <div className="bg-gradient-to-b from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4 h-full flex flex-col">
                <div className="text-2xl mb-3">✨</div>
                <p className="text-sm font-medium text-foreground mb-3">
                  需要帮助编写提示词？
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  尝试使用 <span className="font-semibold text-purple-600 dark:text-purple-400">AI提示词生成</span> 来创建专业的交易策略。
                </p>
                <div className="text-xs text-muted-foreground space-y-1 mb-4">
                  <p className="font-medium">AI将帮助您：</p>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                    <li>生成优化的提示词</li>
                    <li>选择适当的变量</li>
                    <li>添加风险管理</li>
                    <li>通过对话进行优化</li>
                  </ul>
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    setVariablesRefModalOpen(false)
                    handleAiWriteClick()
                  }}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-md hover:shadow-lg transition-all text-xs"
                >
                  ✨ 尝试AI编写
                </Button>
                <p className="text-[10px] text-muted-foreground mt-2 text-center">
                  高级功能
                </p>
              </div>
            </div>

            {/* Right Content - Variables Documentation */}
            <ScrollArea className="flex-1 pr-4">
            {variablesRefLoading ? (
              <div className="flex items-center justify-center py-8">
                <span className="text-muted-foreground">加载中...</span>
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-code:text-primary prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-muted prose-hr:border-border">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-4">
                        <table className="min-w-full border-collapse border border-border text-sm">
                          {children}
                        </table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className="bg-muted">{children}</thead>
                    ),
                    th: ({ children }) => (
                      <th className="border border-border px-3 py-2 text-left font-semibold">
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td className="border border-border px-3 py-2">{children}</td>
                    ),
                    code: ({ children, className }) => {
                      const isInline = !className
                      return isInline ? (
                        <code className="bg-muted text-primary px-1 py-0.5 rounded text-xs">
                          {children}
                        </code>
                      ) : (
                        <code className={className}>{children}</code>
                      )
                    },
                  }}
                >
                  {variablesRefContent}
                </ReactMarkdown>
              </div>
            )}
          </ScrollArea>
          </div>
          <DialogFooter>
            <Button onClick={() => setVariablesRefModalOpen(false)}>
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
