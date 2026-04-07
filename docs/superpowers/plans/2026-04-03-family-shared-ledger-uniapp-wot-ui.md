# Family Shared Ledger Uni-App Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first `uni-app + wot-ui` frontend for the family shared ledger MVP with mock data now and clear service adapters for future backend integration.

**Architecture:** Use a standard `uni-app` app structure with Vue 3 single-file pages, a shared design token stylesheet, and a thin service layer that keeps page code independent from whether data comes from mocks or real APIs. Focus on the MVP flows first: ledger home, manual entry, voice draft confirmation, stats, and profile/book management.

**Tech Stack:** uni-app, Vue 3, wot-design-uni, SCSS, mock service modules

---

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `src/main.ts`
- Create: `src/App.vue`
- Create: `src/manifest.json`
- Create: `src/pages.json`

- [ ] **Step 1: Create the base uni-app project files**
- [ ] **Step 2: Declare dependencies and scripts for Vue 3 + uni-app + wot-ui**
- [ ] **Step 3: Configure app entry, page routing, and tab bar**

### Task 2: Shared Styling And Utilities

**Files:**
- Create: `src/styles/tokens.scss`
- Create: `src/styles/global.scss`
- Create: `src/utils/format.ts`
- Create: `src/utils/navigation.ts`

- [ ] **Step 1: Add shared color, spacing, and elevation tokens**
- [ ] **Step 2: Add formatting helpers for amount, date, and ratio presentation**
- [ ] **Step 3: Add route helpers used by the pages**

### Task 3: Mock Service Boundary

**Files:**
- Create: `src/services/mock/books.ts`
- Create: `src/services/mock/transactions.ts`
- Create: `src/services/mock/stats.ts`
- Create: `src/services/mock/voice.ts`
- Create: `src/services/adapters/bookService.ts`
- Create: `src/services/adapters/transactionService.ts`
- Create: `src/services/adapters/statsService.ts`
- Create: `src/services/adapters/voiceService.ts`
- Create: `src/services/index.ts`

- [ ] **Step 1: Define mock books, members, transactions, and stats data**
- [ ] **Step 2: Expose async service methods so pages consume Promise-based interfaces**
- [ ] **Step 3: Keep adapter signatures stable for later request-layer replacement**

### Task 4: Reusable Components

**Files:**
- Create: `src/components/book-switcher.vue`
- Create: `src/components/summary-card.vue`
- Create: `src/components/transaction-item.vue`
- Create: `src/components/action-bar.vue`
- Create: `src/components/stat-card.vue`
- Create: `src/components/member-pill.vue`

- [ ] **Step 1: Build the current book switcher and summary card**
- [ ] **Step 2: Build reusable transaction rows and quick-action bar**
- [ ] **Step 3: Build small statistic and member display components**

### Task 5: Core Pages

**Files:**
- Create: `src/pages/ledger/index.vue`
- Create: `src/pages/stats/index.vue`
- Create: `src/pages/profile/index.vue`
- Create: `src/pages/entry/index.vue`
- Create: `src/pages/voice/index.vue`
- Create: `src/pages/voice-confirm/index.vue`
- Create: `src/pages/book-manage/index.vue`

- [ ] **Step 1: Implement the ledger home page with current book, summary, and recent transactions**
- [ ] **Step 2: Implement the manual entry page with fast amount and category input**
- [ ] **Step 3: Implement mock voice recognition and the draft confirmation page**
- [ ] **Step 4: Implement stats and profile/book management pages**

### Task 6: Verification

**Files:**
- Verify: `package.json`
- Verify: `src/pages.json`
- Verify: page imports and component registrations

- [ ] **Step 1: Install dependencies**
- [ ] **Step 2: Run the uni-app build command**
- [ ] **Step 3: Fix any build or runtime-facing configuration issues**
