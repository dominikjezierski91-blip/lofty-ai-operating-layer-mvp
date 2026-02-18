function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

interface LoftyDashboardMockProps {
  onOpenBriefing: () => void;
}

export default function LoftyDashboardMock({ onOpenBriefing }: LoftyDashboardMockProps) {
  const navItems = [
    "CRM",
    "Sales",
    "Marketing",
    "Content",
    "Automation",
    "Reporting",
    "Marketplace",
    "AI Copilots",
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex">
      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 pr-14">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20">
          <div className="flex items-center justify-between h-14 px-6">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2L2 12h3v10h14V12h3L12 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-slate-800">Lofty</span>
              </div>
              {/* Nav items */}
              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item, i) => (
                  <button
                    key={item}
                    type="button"
                    className={`px-3 py-2 text-sm rounded-md transition-colors ${
                      i === 0
                        ? "text-blue-600 font-medium bg-blue-50"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {item === "AI Copilots" ? (
                      <span className="flex items-center gap-1">
                        <span className="text-blue-500">✦</span> {item}
                      </span>
                    ) : (
                      item
                    )}
                  </button>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg w-48 max-w-xs">
                <svg
                  className="w-4 h-4 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none w-full"
                />
              </div>
              {/* Profile */}
              <div className="w-9 h-9 rounded-full bg-slate-300 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-slate-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Status bar */}
        <div className="bg-blue-50/80 border-b border-blue-100 px-6 py-2.5 flex items-center justify-between">
          <span className="text-sm text-slate-700">
            0% You have unfinished setup tasks
          </span>
          <button
            type="button"
            className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go
          </button>
        </div>

        {/* Greeting row */}
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-semibold text-slate-900">
            👋 {getGreeting()}, Dominik!
          </h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              My Dashboard
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onOpenBriefing}
              className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              Today&apos;s Priorities
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Dashboard cards grid */}
        <main className="flex-1 px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* New Updates */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <div className="flex gap-4 border-b border-slate-100 pb-3 mb-3">
                <button type="button" className="text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-1">
                  New Updates
                </button>
                <button type="button" className="text-sm text-slate-500 hover:text-slate-700">
                  Announcements
                </button>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                Enter your zip code to learn about the potential leads in your area!
              </p>
              <div className="flex gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    className="w-10 h-10 text-center border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-slate-500">US Region</span>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
              <button
                type="button"
                className="w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
              >
                Check Now!
              </button>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-600 mb-1">✨ New Service: Done-for-you Website</p>
                <div className="flex gap-2 items-center">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg" />
                  <p className="text-xs text-slate-500">We build website, you close deals!</p>
                </div>
              </div>
            </div>

            {/* Hot Sheets */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Hot Sheets</h3>
              <ul className="space-y-2">
                {[
                  { label: "New Listings", count: 352, updates: 42 },
                  { label: "Price Reduced", count: 209, updates: 10 },
                  { label: "Upcoming Open House", count: 77, updates: 8 },
                  { label: "Back on Market", count: 1, updates: null },
                ].map((item) => (
                  <li key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">{item.label}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-slate-500">{item.count} Listings</span>
                      {item.updates !== null && (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">
                          {item.updates} Updates
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Today's New Leads */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">Today&apos;s New Leads</h3>
                <div className="flex gap-1">
                  <button type="button" className="p-1 text-slate-400 hover:text-slate-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                  <button type="button" className="p-1 text-slate-400 hover:text-slate-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">Total: 0 (0 untouched)</p>
              <div className="flex flex-col items-center justify-center py-8 bg-slate-50 rounded-lg">
                <div className="w-16 h-16 bg-slate-200 rounded-full mb-3 opacity-60" />
                <p className="text-sm text-slate-500 text-center px-4">
                  Nothing on your to-do list yet — Enjoy your day!
                </p>
              </div>
            </div>

            {/* Today's Opportunities */}
            <DashboardCard
              title="Today's Opportunities"
              items={[
                { label: "High Interest", value: 0 },
                { label: "Likely Sellers", value: 0 },
                { label: "Back to Site", value: 0 },
              ]}
              showSettings={false}
            />

            {/* Need Keep In Touch */}
            <DashboardCard
              title="Need Keep In Touch"
              items={[
                { label: "Birthday", value: 0 },
                { label: "Follow-Up", value: 0 },
              ]}
              showSettings={false}
            />

            {/* Transactions */}
            <DashboardCard
              title="Transactions"
              items={[
                { label: "Near Deadline", value: 0 },
                { label: "Expired", value: 0 },
              ]}
              showSettings
            />

            {/* Today's Tasks */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Today&apos;s Tasks</h3>
              <div className="grid grid-cols-4 gap-3">
                {["Call", "Text", "Email", "Other"].map((type) => (
                  <div key={type} className="text-center">
                    <p className="text-2xl font-semibold text-slate-900">0</p>
                    <p className="text-xs text-slate-500">{type}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Appointments / Showings */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <div className="flex gap-4 border-b border-slate-100 pb-3 mb-3">
                <button type="button" className="text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-1">
                  Appointments
                </button>
                <button type="button" className="text-sm text-slate-500 hover:text-slate-700">
                  Showings
                </button>
              </div>
              <div className="py-6 bg-slate-50 rounded-lg flex flex-col items-center justify-center">
                <p className="text-sm text-slate-500">No appointments today</p>
              </div>
            </div>

            {/* My Listings */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 mb-4">My Listings</h3>
              <div className="py-6 bg-slate-50 rounded-lg flex flex-col items-center justify-center">
                <p className="text-sm text-slate-500">No active listings</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Right-side vertical utility rail */}
      <aside className="fixed top-0 right-0 h-full w-14 bg-white border-l border-slate-200/80 flex flex-col items-center py-4 gap-2 z-20">
        <button
          type="button"
          className="p-2 text-slate-400 hover:text-slate-600 rounded-lg"
          aria-label="Close panel"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center">
          <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
        {[
          { icon: "sparkle", blue: true },
          { icon: "phone", blue: false },
          { icon: "envelope", blue: false },
          { icon: "bell", blue: false },
          { icon: "help", blue: false },
          { icon: "settings", blue: false },
        ].map(({ icon, blue }) => (
          <button
            key={icon}
            type="button"
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
              blue ? "border-blue-200 text-blue-600 bg-blue-50" : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {icon === "sparkle" && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
              </svg>
            )}
            {icon === "phone" && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            )}
            {icon === "envelope" && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            )}
            {icon === "bell" && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            )}
            {icon === "help" && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {icon === "settings" && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
          </button>
        ))}
      </aside>
    </div>
  );
}

function DashboardCard({
  title,
  items,
  showSettings,
}: {
  title: string;
  items: { label: string; value: number }[];
  showSettings: boolean;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <div className="flex gap-1">
          <button type="button" className="p-1 text-slate-400 hover:text-slate-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          {showSettings && (
            <button type="button" className="p-1 text-slate-400 hover:text-slate-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
            <p className="text-xs text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>
      <div className="py-6 bg-slate-50 rounded-lg flex flex-col items-center justify-center">
        <div className="w-12 h-12 bg-slate-200 rounded-full mb-2 opacity-50" />
        <p className="text-sm text-slate-500 text-center px-2">
          Nothing on your to-do list yet — Enjoy your day!
        </p>
      </div>
    </div>
  );
}
