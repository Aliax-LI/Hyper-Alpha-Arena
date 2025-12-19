import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, PlusCircle, List } from 'lucide-react';
import WalletSelector from './WalletSelector';
import BalanceCard from './BalanceCard';
import PositionsTable from './PositionsTable';
import OrderForm from './OrderForm';
import WalletApiUsage from './WalletApiUsage';
import type { HyperliquidEnvironment } from '@/lib/types/hyperliquid';

interface WalletOption {
  wallet_id: number
  account_id: number
  account_name: string
  model: string | null
  wallet_address: string
  environment: HyperliquidEnvironment
  is_active: boolean
  max_leverage: number
  default_leverage: number
}

const AVAILABLE_SYMBOLS = ['BTC', 'ETH', 'SOL', 'AVAX', 'MATIC', 'ARB', 'OP'];

export default function HyperliquidPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedWallet, setSelectedWallet] = useState<WalletOption | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isWalletSwitching, setIsWalletSwitching] = useState(false);

  const handleWalletSelect = (wallet: WalletOption) => {
    setIsWalletSwitching(true);
    setSelectedWallet(wallet);
    setRefreshTrigger((prev) => prev + 1);
    // Give components time to start loading, then clear switching flag
    setTimeout(() => setIsWalletSwitching(false), 1000);
  };

  const handleOrderPlaced = () => {
    setRefreshTrigger((prev) => prev + 1);
      toast.success('正在刷新持仓和余额');
  };

  const handlePositionClosed = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="container mx-auto p-6 h-full overflow-y-scroll">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Hyperliquid交易</h1>
        <p className="text-gray-600 mt-1">
          手动交易操作
        </p>
      </div>

      {/* Wallet Selector */}
      <div className="mb-6">
        <WalletSelector
          selectedWalletId={selectedWallet?.wallet_id || null}
          onSelect={handleWalletSelect}
        />
      </div>

      {/* Trading interface if wallet is selected and active */}
      {selectedWallet && selectedWallet.is_active && (
        <div className="relative">
          {isWalletSwitching && (
            <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">正在加载钱包数据...</p>
              </div>
            </div>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>概览</span>
            </TabsTrigger>
            <TabsTrigger value="trade" className="flex items-center space-x-2">
              <PlusCircle className="w-4 h-4" />
              <span>交易</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BalanceCard
                accountId={selectedWallet.account_id}
                environment={selectedWallet.environment}
                autoRefresh={true}
                refreshInterval={300}
                refreshTrigger={refreshTrigger}
              />

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
                  <h3 className="text-lg font-semibold mb-3">快速统计</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">最大杠杆</span>
                      <span className="font-bold text-lg">{selectedWallet.max_leverage}x</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">默认杠杆</span>
                      <span className="font-bold text-lg">{selectedWallet.default_leverage}x</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-100">
                  <h3 className="text-lg font-semibold mb-3">风险管理</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• 从较低杠杆开始（2-3倍）</li>
                    <li>• 密切关注清算价格</li>
                    <li>• 保持保证金使用率低于75%</li>
                    <li>• 在可用时使用止损订单</li>
                    <li>• 永远不要承担超出承受能力的风险</li>
                  </ul>
                </div>
              </div>
            </div>

            <PositionsTable
              accountId={selectedWallet.account_id}
              environment={selectedWallet.environment}
              autoRefresh={true}
              refreshInterval={300}
              refreshTrigger={refreshTrigger}
              onPositionClosed={handlePositionClosed}
            />

            <WalletApiUsage
              accountId={selectedWallet.account_id}
              environment={selectedWallet.environment}
            />
          </TabsContent>

          <TabsContent value="trade" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <OrderForm
                  accountId={selectedWallet.account_id}
                  environment={selectedWallet.environment}
                  availableSymbols={AVAILABLE_SYMBOLS}
                  maxLeverage={selectedWallet.max_leverage}
                  defaultLeverage={selectedWallet.default_leverage}
                  onOrderPlaced={handleOrderPlaced}
                />
              </div>

              <div className="space-y-6">
                <BalanceCard
                  accountId={selectedWallet.account_id}
                  environment={selectedWallet.environment}
                  autoRefresh={false}
                  refreshTrigger={refreshTrigger}
                />

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-900 mb-2 text-sm">
                    交易提示
                  </h4>
                  <ul className="space-y-1 text-xs text-yellow-800">
                    <li>• 市价单立即执行</li>
                    <li>• 限价单可能不会立即成交</li>
                    <li>• 杠杆越高，风险越大</li>
                    <li>• 交易前检查清算价格</li>
                    <li>• 平仓以释放保证金</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        </div>
      )}

      {/* Disabled wallet warning */}
      {selectedWallet && !selectedWallet.is_active && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h3 className="font-semibold text-red-900 mb-2">钱包已禁用</h3>
          <p className="text-sm text-red-800">
            请在AI交易员管理页面重新启用此钱包后再进行交易。
          </p>
        </div>
      )}
    </div>
  );
}
