export const LANGS = ["en", "ja"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";
export const LANG_COOKIE = "lang";

export function isLang(value: string | undefined | null): value is Lang {
  return value === "en" || value === "ja";
}

export function langTag(lang: Lang): string {
  return lang === "ja" ? "ja-JP" : "en-US";
}

const en = {
  langToggleLabel: "Language",
  navPricing: "Pricing",
  navDashboard: "Dashboard",
  navSignIn: "Sign in",
  navGetStarted: "Get started",
  navSignOut: "Sign out",
  homeHeading: "Create an account, choose a plan, manage your subscription",
  homeText:
    "Sign in to view your subscription, or start with a plan on the pricing page.",
  homeCreateAccount: "Create account",
  homeViewPlans: "View plans",
  pricingTitle: "Pricing",
  pricingDescription: "Choose a subscription plan.",
  plansUnavailable: "Plans are unavailable right now. Please try again later.",
  plansEmpty:
    "No plans are available right now. Please check back later.",
  planSubscribe: "Subscribe",
  planCustom: "Custom",
  intervalMonth: "month",
  dashboardTitle: "Dashboard",
  checkoutSuccess:
    "Payment received. The subscription appears here once Stripe confirms it.",
  checkoutCancelled: "Checkout cancelled.",
  signedInAs: "Signed in as",
  subscriptionHeading: "Subscription",
  planLabel: "Plan",
  statusLabel: "Status",
  currentPeriodEnds: "Current period ends",
  cancelsAtPeriodEnd: "Cancels at the end of the current period.",
  noActiveSubscription: "No active subscription.",
  viewPlans: "View plans",
  manageBilling: "Manage billing",
  notFoundTitle: "Page not found",
  notFoundText: "The page you are looking for does not exist.",
  notFoundBack: "Back to home",
  signInTitle: "Sign in",
  signUpTitle: "Create account",
  emailLabel: "Email",
  passwordLabel: "Password",
  signInSubmit: "Sign in",
  signUpSubmit: "Create account",
  authSwitchToSignUp: "Create an account",
  authSwitchToSignIn: "Sign in",
  signInRequired: "Sign in to start a subscription.",
  signInToContinue: "Sign in to continue.",
  checkEmailConfirm: "Check your email to confirm your account.",
  checkoutStartFailed: "Unable to start checkout.",
  portalOpenFailed: "Unable to open the billing portal.",
  portalNoCustomer: "No Stripe customer found for this account.",
  statuses: {
    active: "Active",
    trialing: "Trialing",
    past_due: "Past due",
    canceled: "Cancelled",
    unpaid: "Unpaid",
    incomplete: "Incomplete",
  },
};

export type Dict = typeof en;

const ja: Dict = {
  langToggleLabel: "言語",
  navPricing: "料金",
  navDashboard: "ダッシュボード",
  navSignIn: "ログイン",
  navGetStarted: "はじめる",
  navSignOut: "ログアウト",
  homeHeading: "アカウントを作成し、プランを選び、サブスクリプションを管理",
  homeText:
    "ログインするとサブスクリプションを確認できます。または料金ページからプランを選択してください。",
  homeCreateAccount: "アカウントを作成",
  homeViewPlans: "プランを見る",
  pricingTitle: "料金",
  pricingDescription: "サブスクリプションのプランを選択してください。",
  plansUnavailable: "ただいまプランを表示できません。後ほど再度お試しください。",
  plansEmpty: "現在利用できるプランはありません。しばらくしてから再度ご確認ください。",
  planSubscribe: "登録する",
  planCustom: "カスタム",
  intervalMonth: "月",
  dashboardTitle: "ダッシュボード",
  checkoutSuccess:
    "お支払いを受け付けました。Stripe の確認後、ここにサブスクリプションが表示されます。",
  checkoutCancelled: "チェックアウトをキャンセルしました。",
  signedInAs: "ログイン中のアカウント",
  subscriptionHeading: "サブスクリプション",
  planLabel: "プラン",
  statusLabel: "状態",
  currentPeriodEnds: "現在の期間の終了日",
  cancelsAtPeriodEnd: "現在の期間の終了時にキャンセルされます。",
  noActiveSubscription: "有効なサブスクリプションはありません。",
  viewPlans: "プランを見る",
  manageBilling: "支払い管理",
  notFoundTitle: "ページが見つかりません",
  notFoundText: "お探しのページは存在しません。",
  notFoundBack: "ホームに戻る",
  signInTitle: "ログイン",
  signUpTitle: "アカウントを作成",
  emailLabel: "メールアドレス",
  passwordLabel: "パスワード",
  signInSubmit: "ログイン",
  signUpSubmit: "アカウントを作成",
  authSwitchToSignUp: "アカウントを作成",
  authSwitchToSignIn: "ログイン",
  signInRequired: "サブスクリプションの登録にはログインが必要です。",
  signInToContinue: "続行するにはログインしてください。",
  checkEmailConfirm: "確認メールを送信しました。メールをご確認ください。",
  checkoutStartFailed: "チェックアウトを開始できませんでした。",
  portalOpenFailed: "支払い管理を開けませんでした。",
  portalNoCustomer: "このアカウントには Stripe の顧客情報がありません。",
  statuses: {
    active: "有効",
    trialing: "トライアル中",
    past_due: "支払い遅延",
    canceled: "キャンセル済み",
    unpaid: "未払い",
    incomplete: "未完了",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, ja };
