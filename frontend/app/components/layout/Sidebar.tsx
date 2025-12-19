import { BarChart3, FileText, NotebookPen, Coins } from 'lucide-react'

// AI Trader icon component (custom SVG)
const AITraderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1024 1024" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M946 528.156a18 18 0 0 1-18-18V102a18 18 0 0 1 36 0v408.156a18 18 0 0 1-18 18zM70 527.064a18.004 18.004 0 0 1-18-18V102a18 18 0 0 1 36 0v407.06a18.004 18.004 0 0 1-18 18.004z" fill="#6E6E96"/>
    <path d="M27.016 680.908c0 30.928 25.072 56 56 56H930c30.928 0 56-25.072 56-56v-115.844c0-30.928-25.072-56-56-56H83.016c-30.928 0-56 25.072-56 56v115.844z" fill="#54BCE8"/>
    <path d="M930 754.916H83.016c-40.804 0-74-33.196-74-74v-115.852c0-40.804 33.196-74 74-74H930c40.804 0 74 33.192 74 74v115.852c0 40.804-33.196 74-74 74zM83.016 527.064c-20.952 0-38 17.048-38 38v115.852c0 20.948 17.048 38 38 38H930c20.952 0 38-17.052 38-38v-115.852c0-20.952-17.048-38-38-38H83.016z" fill="#6E6E96"/>
    <path d="M881.236 835.864c0 68.1-55.716 123.816-123.812 123.816H258.612c-68.1 0-123.816-55.716-123.816-123.816v-425.76c0-68.1 55.716-123.816 123.816-123.816h498.804c68.1 0 123.82 55.716 123.82 123.816v425.76z" fill="#7FDDFF"/>
    <path d="M345.284 575.208m-114.972 0a114.972 114.972 0 1 0 229.944 0 114.972 114.972 0 1 0-229.944 0Z" fill="#E6E8F3"/>
    <path d="M672.08 575.208m-114.972 0a114.972 114.972 0 1 0 229.944 0 114.972 114.972 0 1 0-229.944 0Z" fill="#E6E8F3"/>
    <path d="M320 555.208h48.792V604H320zM647.688 555.208h48.792V604h-48.792zM374.76 782h274.484v36H374.76z" fill="#6E6E96"/>
  </svg>
)

// K-Lines icon component (custom SVG)
const KLinesIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1026 1024" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M59.733333 910.222222V51.2h-56.888889v910.222222h1024V910.222222z"/>
    <path d="M258.844444 620.088889h56.888889v-85.333333h56.888889v-227.555556h-56.888889v-56.888889h-56.888889v56.888889h-56.888888v227.555556h56.888888zM514.844444 790.755556h56.888889v-256h56.888889v-341.333334h-56.888889v-113.777778h-56.888889v113.777778h-56.888888v341.333334h56.888888zM770.844444 705.422222h56.888889v-142.222222h56.888889v-199.111111h-56.888889v-142.222222h-56.888889v142.222222h-56.888888v199.111111h56.888888z"/>
  </svg>
)

// Premium icon component (custom SVG)
const PremiumIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M270.218971 121.212343h483.474286a29.257143 29.257143 0 0 1 23.3472 11.644343l188.416 249.885257a29.257143 29.257143 0 0 1-1.8432 37.419886L533.942857 887.749486a29.257143 29.257143 0 0 1-43.037257 0.058514L60.416 421.595429a29.257143 29.257143 0 0 1-1.930971-37.390629l188.328228-251.260343a29.257143 29.257143 0 0 1 23.405714-11.702857z" fill="#FFA100"/>
    <path d="M768.292571 121.212343l197.163886 261.558857a29.257143 29.257143 0 0 1-1.8432 37.390629L532.714057 889.066057a11.702857 11.702857 0 0 1-20.304457-7.899428L512 257.024l256.292571-135.840914z" fill="#FFC663"/>
    <path d="M721.598171 386.340571a29.257143 29.257143 0 0 1 0.994743 1.024l22.7328 23.873829a29.257143 29.257143 0 0 1 0 40.3456l-189.410743 198.890057-22.7328 23.873829a29.257143 29.257143 0 0 1-1.726171 1.667657l1.755429-1.667657a29.4912 29.4912 0 0 1-19.456 9.0112 28.935314 28.935314 0 0 1-18.080915-4.9152 30.193371 30.193371 0 0 1-4.856685-4.096l1.960228 1.872457-0.965486-0.877714-0.994742-0.994743-22.7328-23.873829-189.410743-198.890057a29.257143 29.257143 0 0 1 0-40.374857l22.7328-23.844572a29.257143 29.257143 0 0 1 42.364343 0L512 563.960686l168.228571-176.596115a29.257143 29.257143 0 0 1 41.3696-1.024z" fill="currentColor"/>
  </svg>
)

// Signal icon component (custom SVG)
const SignalIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1024 1024" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M1024 483.2c-6.4-124.8-60.8-243.2-150.4-332.8C784 60.8 665.6 9.6 540.8 0h-57.6C358.4 9.6 240 60.8 150.4 150.4 60.8 240 9.6 358.4 0 483.2v57.6c6.4 124.8 60.8 243.2 150.4 332.8 89.6 89.6 208 140.8 332.8 150.4h57.6c124.8-6.4 243.2-60.8 332.8-150.4 89.6-89.6 140.8-208 150.4-332.8v-57.6zM396.8 262.4c28.8-12.8 57.6-22.4 86.4-25.6v124.8c-60.8 12.8-108.8 60.8-121.6 121.6H236.8c3.2-41.6 19.2-83.2 41.6-118.4 12.8 6.4 25.6 9.6 38.4 9.6 48 0 83.2-38.4 83.2-83.2 0-12.8 0-19.2-3.2-28.8zM230.4 288c0 12.8 3.2 22.4 6.4 35.2-32 48-51.2 102.4-57.6 160H57.6C70.4 256 256 70.4 483.2 57.6v124.8c-44.8 3.2-86.4 16-124.8 35.2-12.8-6.4-28.8-12.8-44.8-12.8-44.8 0-83.2 38.4-83.2 83.2z m131.2 252.8c12.8 60.8 60.8 108.8 121.6 121.6v124.8c-128-12.8-233.6-115.2-246.4-246.4h124.8z m121.6 300.8v124.8C256 953.6 70.4 768 57.6 540.8h124.8c12.8 160 140.8 288 300.8 300.8z m0-300.8v64c-32-9.6-54.4-35.2-64-64h64z m0-121.6v64h-64c9.6-32 32-54.4 64-64z m57.6 64v-64c32 9.6 54.4 35.2 64 64h-64z m188.8 57.6c6.4 22.4 25.6 38.4 44.8 48-32 108.8-124.8 185.6-236.8 198.4v-124.8c60.8-12.8 108.8-60.8 121.6-121.6h70.4z m3.2-57.6h-70.4c-12.8-60.8-60.8-108.8-121.6-121.6V236.8c112 12.8 204.8 89.6 236.8 198.4-22.4 9.6-38.4 25.6-44.8 48z m-192 121.6v-64h64c-9.6 32-32 54.4-64 64z m0 236.8c70.4-6.4 134.4-32 185.6-76.8 25.6-22.4 51.2-51.2 67.2-80 19.2-28.8 32-60.8 38.4-92.8 25.6-6.4 48-28.8 54.4-51.2h76.8C953.6 768 768 953.6 540.8 966.4v-124.8z m256-502.4c-19.2-28.8-41.6-57.6-67.2-80-54.4-44.8-118.4-70.4-185.6-76.8V57.6c224 12.8 409.6 198.4 422.4 425.6h-76.8c-9.6-25.6-28.8-44.8-54.4-51.2-9.6-35.2-22.4-64-38.4-92.8z"/>
  </svg>
)

const CommunityIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M512 512m-512 0a512 512 0 1 0 1024 0 512 512 0 1 0-1024 0Z" fill="#7AA5DA" />
    <path d="M1023.848 500.154 796.566 273.25l-370.216 451.26 266.568 266.568C886.394 917.976 1024 731.07 1024 512c0-3.962-.062-7.91-.152-11.846z" fill="#5786B5" />
    <path d="M767.434 267.04c20.412-7.964 41.512 9.896 37.03 31.34l-91.54 437.562c-4.276 20.514-28.376 29.754-45.27 17.342l-138.188-101.434-70.438 71.922c-12.378 12.62-33.72 7.482-39.03-9.344l-50.82-161.324-136.224-40.236c-17.894-5.276-18.928-30.168-1.586-36.96L767.434 267.04z m-67.198 97.09c5.964-5.276-.966-14.584-7.724-10.378l-294.03 182.354a13.362 13.362 0 0 0-5.724 15.342l40.098 176.08c.794 2.69 4.654 2.31 5-.482l8.964-134.188a13.268 13.268 0 0 1 4.414-8.55l249.002-220.178z" fill="#fff" />
    <path d="M692.514 353.752c6.758-4.206 13.688 5.102 7.724 10.378l-249 220.178a13.286 13.286 0 0 0-4.414 8.55l-8.964 134.188c-.344 2.792-4.206 3.172-5 .482l-40.098-176.08a13.36 13.36 0 0 1 5.724-15.342l294.028-182.354z" fill="#9EC2E5" />
    <path d="M434.308 729.356c-6.482-2.31-11.964-7.482-14.308-14.93l-50.82-161.324-136.224-40.236c-17.894-5.276-18.928-30.168-1.586-36.96L767.434 267.04c13.17-5.138 26.652.482 33.306 10.896a28.836 28.836 0 0 0-4.378-5.206L432.686 569.62v12.998l-2-1.448 2 81.852v65.646c.518.242 1.068.448 1.62.62v.068h.002z" fill="#fff" />
    <path d="M805.05 291.036a29.944 29.944 0 0 1-.586 7.344l-91.54 437.562c-4.276 20.514-28.376 29.754-45.27 17.342l-138.188-101.434-96.78-69.232v-12.998l363.676-296.892a28.754 28.754 0 0 1 4.378 5.206c.242.414.482.792.724 1.172.206.414.448.828.656 1.206.206.414.414.828.586 1.242.206.448.38.862.552 1.31.138.38.31.792.448 1.242.448 1.344.792 2.724 1.034 4.172.138.896.242 1.794.31 2.758z" fill="#D1D1D1" />
  </svg>
)

const HowToUseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1024 1024" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M872.704 938.581333V151.253333a32.810667 32.810667 0 0 0-32.810667-32.810666H216.576a65.621333 65.621333 0 1 0 0 131.242666H774.357333a32.810667 32.810667 0 0 1 32.810667 32.810667v688.853333H216.618667A131.541333 131.541333 0 0 1 85.290667 840.021333V184.021333A131.541333 131.541333 0 0 1 216.618667 52.693333h688.853333A33.109333 33.109333 0 0 1 938.624 85.461333v787.584a33.109333 33.109333 0 0 1-33.152 32.810667 32.768 32.768 0 0 0-32.768 32.682667m-364.544-150.656a42.026667 42.026667 0 0 0-40.533333-43.477334h-2.986667a41.898667 41.898667 0 0 0-43.136 40.704v2.773334a40.277333 40.277333 0 0 0 12.245333 30.378666 40.704 40.704 0 0 0 30.890667 12.586667 42.666667 42.666667 0 0 0 31.232-12.586667 40.448 40.448 0 0 0 12.288-30.378666m-192.725333-263.338667a33.877333 33.877333 0 0 0 12.074666 27.306667 39.082667 39.082667 0 0 0 23.637334 8.917333h2.261333a39.253333 39.253333 0 0 0 21.333333-6.912 25.130667 25.130667 0 0 0 10.581334-21.76 55.850667 55.850667 0 0 1 5.034666-21.333333 95.530667 95.530667 0 0 1 14.592-23.978667 81.493333 81.493333 0 0 1 22.570667-19.498667 57.514667 57.514667 0 0 1 30.08-8.533333 77.226667 77.226667 0 0 1 51.925333 16.341333 46.933333 46.933333 0 0 1 18.133334 41.002667 41.728 41.728 0 0 1-6.954667 22.570667 103.509333 103.509333 0 0 1-18.090667 19.712c-6.656 6.272-13.781333 11.861333-21.333333 17.834666l-2.261333 1.664a277.546667 277.546667 0 0 0-23.466667 20.309334 110.933333 110.933333 0 0 0-18.645333 22.570666 51.2 51.2 0 0 0-8.533334 26.453334l0.896 27.605333a29.226667 29.226667 0 0 0 10.112 20.266667 39.168 39.168 0 0 0 26.410667 10.112 36.352 36.352 0 0 0 26.24-10.581334 25.258667 25.258667 0 0 0 8.533333-22.869333V654.293333a31.786667 31.786667 0 0 1 14.250667-24.277333 280.746667 280.746667 0 0 1 10.112-8.533333c5.461333-4.650667 11.221333-9.6 17.536-14.805334l6.144-5.034666a266.666667 266.666667 0 0 0 34.56-35.498667 77.696 77.696 0 0 0 17.322667-45.610667 169.344 169.344 0 0 0-5.845334-52.352 96.085333 96.085333 0 0 0-23.466666-42.112 122.965333 122.965333 0 0 0-42.666667-27.818666 169.6 169.6 0 0 0-61.610667-10.112 158.208 158.208 0 0 0-72.533333 15.232 147.584 147.584 0 0 0-46.933333 37.333333 128.896 128.896 0 0 0-25.045334 45.184 111.914667 111.914667 0 0 0-6.741333 38.997333" />
  </svg>
)

interface SidebarProps {
  currentPage?: string
  onPageChange?: (page: string) => void
  onAccountUpdated?: () => void  // Add callback to notify when accounts are updated
}

export default function Sidebar({ currentPage = 'comprehensive', onPageChange, onAccountUpdated }: SidebarProps) {
  const communityLink = 'https://t.me/+RqxjT7Gttm9hOGEx'

  const desktopNav = [
    { label: '仪表盘', page: 'comprehensive', icon: BarChart3 },
    { label: 'AI交易员', page: 'trader-management', icon: AITraderIcon },
    { label: '提示词', page: 'prompt-management', icon: NotebookPen },
    { label: '信号', page: 'signal-management', icon: SignalIcon },
    { label: '手动交易', page: 'hyperliquid', icon: Coins },
    { label: 'K线', page: 'klines', icon: KLinesIcon },
    { label: '高级功能', page: 'premium-features', icon: PremiumIcon },
    { label: '系统日志', page: 'system-logs', icon: FileText },
  ] as const

  return (
    <>
      <aside className="w-16 md:w-52 border-r h-full p-4 flex flex-col fixed md:relative left-0 top-0 z-50 bg-background space-y-6">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:flex-col md:space-y-2">
          {desktopNav.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.page
            return (
              <button
                key={item.page}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-secondary/80 text-secondary-foreground' : 'hover:bg-muted text-muted-foreground'
                }`}
                onClick={() => onPageChange?.(item.page)}
                title={item.label}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            )
          })}

          <button
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted text-muted-foreground"
            onClick={() => window.open('https://www.akooi.com/docs/guide/getting-started.html', '_blank', 'noopener,noreferrer')}
            title="How to Use"
          >
            <HowToUseIcon className="w-5 h-5 flex-shrink-0" />
            <span>使用指南</span>
          </button>

          <button
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted text-muted-foreground"
            onClick={() => window.open(communityLink, '_blank', 'noopener,noreferrer')}
            title="Telegram Community"
          >
            <CommunityIcon className="w-5 h-5 flex-shrink-0" />
            <span>社区</span>
          </button>
        </nav>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex flex-row items-center justify-around fixed bottom-0 left-0 right-0 bg-background border-t h-16 px-4 z-50">
          <button
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-colors ${
              currentPage === 'comprehensive'
                ? 'bg-secondary/80 text-secondary-foreground'
                : 'hover:bg-muted text-muted-foreground'
            }`}
            onClick={() => onPageChange?.('comprehensive')}
            title="Dashboard"
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-xs mt-1">仪表盘</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-colors ${
              currentPage === 'trader-management'
                ? 'bg-secondary/80 text-secondary-foreground'
                : 'hover:bg-muted text-muted-foreground'
            }`}
            onClick={() => onPageChange?.('trader-management')}
            title="AI Trader"
          >
            <AITraderIcon className="w-5 h-5" />
            <span className="text-xs mt-1">AI交易员</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-colors ${
              currentPage === 'hyperliquid'
                ? 'bg-secondary/80 text-secondary-foreground'
                : 'hover:bg-muted text-muted-foreground'
            }`}
            onClick={() => onPageChange?.('hyperliquid')}
            title="Manual Trading"
          >
            <Coins className="w-5 h-5" />
            <span className="text-xs mt-1">手动</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-colors ${
              currentPage === 'klines'
                ? 'bg-secondary/80 text-secondary-foreground'
                : 'hover:bg-muted text-muted-foreground'
            }`}
            onClick={() => onPageChange?.('klines')}
            title="K-Lines"
          >
            <KLinesIcon className="w-5 h-5" />
            <span className="text-xs mt-1">K线</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-colors ${
              currentPage === 'premium-features'
                ? 'bg-secondary/80 text-secondary-foreground'
                : 'hover:bg-muted text-muted-foreground'
            }`}
            onClick={() => onPageChange?.('premium-features')}
            title="Premium"
          >
            <PremiumIcon className="w-5 h-5" />
            <span className="text-xs mt-1">高级</span>
          </button>
        </nav>
      </aside>

    </>
  )
}
