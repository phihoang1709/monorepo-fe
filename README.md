# React Monorepo Frontend

🚀 Một monorepo hiện đại được xây dựng với React, TypeScript, Tailwind CSS, và Shadcn/ui components.

## 📋 Mục lục

- [Tổng quan](#tổng-quan)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cài đặt](#cài-đặt)
- [Phát triển](#phát-triển)
- [Build và Deploy](#build-và-deploy)
- [Docker](#docker)
- [Tính năng](#tính-năng)
- [Scripts](#scripts)
- [Đóng góp](#đóng-góp)

## 🎯 Tổng quan

Dự án này là một monorepo frontend chứa:
- **Admin App**: Ứng dụng quản trị viên
- **Portal App**: Ứng dụng portal người dùng
- **UI Package**: Thư viện components dùng chung

## 📁 Cấu trúc dự án

```
monorepo-fe/
├── apps/
│   ├── admin/                 # Ứng dụng Admin
│   │   ├── src/
│   │   │   ├── components/    # Components riêng của admin
│   │   │   ├── pages/         # Các trang
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── store/         # Redux store
│   │   │   └── i18n.ts        # Cấu hình đa ngôn ngữ
│   │   ├── Dockerfile         # Docker config
│   │   └── package.json
│   └── portal/                # Ứng dụng Portal
│       ├── src/
│       │   ├── components/    # Components riêng của portal
│       │   ├── pages/         # Các trang
│       │   ├── hooks/         # Custom hooks
│       │   ├── store/         # Redux store
│       │   └── i18n.ts        # Cấu hình đa ngôn ngữ
│       ├── Dockerfile         # Docker config
│       └── package.json
├── packages/
│   └── ui/                    # Thư viện UI components dùng chung
│       ├── src/
│       │   ├── components/    # Shadcn/ui components
│       │   ├── lib/           # Utilities
│       │   └── index.ts       # Entry point
│       └── package.json
├── docker-compose.yml         # Docker Compose config
├── turbo.json                 # Turbo config
├── pnpm-workspace.yaml        # PNPM workspace config
└── biome.json                 # Biome linting config
```

## 🛠 Công nghệ sử dụng

### Core Technologies
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool và dev server
- **PNPM** - Package manager
- **Turbo** - Monorepo build system

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **Shadcn/ui** - Re-usable components
- **Radix UI** - Headless UI primitives
- **Class Variance Authority (CVA)** - Component variants
- **Lucide React** - Icon library

### State Management
- **Redux Toolkit** - State management
- **React Router** - Client-side routing

### Development Tools
- **Biome** - Linting và formatting
- **Husky** - Git hooks
- **Lint-staged** - Pre-commit linting
- **PostCSS** - CSS processing

### Internationalization
- **i18next** - Internationalization framework
- **react-i18next** - React integration

### Error Handling
- **React Error Boundary** - Error boundaries

## 🚀 Cài đặt

### Yêu cầu hệ thống
- Node.js >= 18
- PNPM >= 8
- Docker (tùy chọn)

### Cài đặt dependencies

```bash
# Clone repository
git clone <repository-url>
cd monorepo-fe

# Cài đặt dependencies
pnpm install
```

## 💻 Phát triển

### Chạy tất cả ứng dụng

```bash
# Chạy tất cả apps trong development mode
pnpm dev
```

Các ứng dụng sẽ chạy trên:
- **Admin**: http://localhost:3000
- **Portal**: http://localhost:3001
- **UI Package**: Watch mode (tsup)

### Chạy từng ứng dụng riêng lẻ

```bash
# Chạy admin app
pnpm --filter admin dev

# Chạy portal app
pnpm --filter portal dev

# Build UI package trong watch mode
pnpm --filter @monorepo/ui dev
```

## 🏗 Build và Deploy

### Build tất cả

```bash
# Build tất cả packages và apps
pnpm build
```

### Build từng ứng dụng

```bash
# Build admin app
pnpm --filter admin build

# Build portal app
pnpm --filter portal build

# Build UI package
pnpm --filter @monorepo/ui build
```

### Preview build

```bash
# Preview admin app
pnpm --filter admin preview

# Preview portal app
pnpm --filter portal preview
```

## 🐳 Docker

### Chạy với Docker Compose

```bash
# Build và chạy tất cả services
docker-compose up --build

# Chạy trong background
docker-compose up -d --build

# Dừng services
docker-compose down
```

### Build Docker images riêng lẻ

```bash
# Build admin app
docker build -f apps/admin/Dockerfile -t admin-app .

# Build portal app
docker build -f apps/portal/Dockerfile -t portal-app .
```

## ✨ Tính năng

### 🎨 UI Components
- **Button**: Nhiều variants (default, destructive, outline, secondary, ghost, link)
- **Input**: Form input với validation
- **Label**: Form labels
- **Dropdown Menu**: Menu dropdown với Radix UI
- **Theme System**: Dark/Light/System theme support

### 🌐 Internationalization
- Hỗ trợ đa ngôn ngữ với i18next
- Lazy loading cho language files
- Namespace support

### 📱 Responsive Design
- Mobile-first approach
- Tailwind CSS breakpoints
- Flexible grid system

### 🛡 Error Handling
- React Error Boundaries
- Graceful error fallbacks
- Development error overlay

### 🎯 State Management
- Redux Toolkit với TypeScript
- Slice-based architecture
- Async thunks support

## 📜 Scripts

### Root level scripts

```bash
pnpm dev          # Chạy tất cả apps trong dev mode
pnpm build        # Build tất cả packages và apps
pnpm lint         # Lint tất cả code
pnpm format       # Format code với Biome
pnpm type-check   # Type checking
pnpm clean        # Xóa build artifacts
```

### App-specific scripts

```bash
# Admin app
pnpm --filter admin dev
pnpm --filter admin build
pnpm --filter admin preview
pnpm --filter admin lint

# Portal app
pnpm --filter portal dev
pnpm --filter portal build
pnpm --filter portal preview
pnpm --filter portal lint

# UI package
pnpm --filter @monorepo/ui dev
pnpm --filter @monorepo/ui build
pnpm --filter @monorepo/ui lint
```

## 🔧 Cấu hình

### Tailwind CSS
- Cấu hình trong `tailwind.config.ts` của mỗi app
- Shared design tokens
- CSS variables cho theming

### TypeScript
- Strict mode enabled
- Path mapping configured
- Shared base config

### Biome
- ESLint alternative
- Fast linting và formatting
- Cấu hình trong `biome.json`

### Turbo
- Intelligent caching
- Parallel execution
- Dependency-aware builds

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

### Coding Standards

- Sử dụng TypeScript cho type safety
- Follow Biome linting rules
- Viết tests cho components mới
- Sử dụng conventional commits

### Pre-commit Hooks

- Lint-staged sẽ chạy Biome trên staged files
- Type checking
- Build validation

## 📝 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.

## 🆘 Hỗ trợ

Nếu bạn gặp vấn đề hoặc có câu hỏi:

1. Kiểm tra [Issues](../../issues) hiện có
2. Tạo issue mới với template phù hợp
3. Cung cấp thông tin chi tiết về môi trường và lỗi

## 🚀 Roadmap

- [ ] Testing setup (Jest, React Testing Library)
- [ ] Storybook integration
- [ ] CI/CD pipeline
- [ ] Performance monitoring
- [ ] PWA support
- [ ] Micro-frontend architecture

---

**Được xây dựng với ❤️ bởi team phát triển**