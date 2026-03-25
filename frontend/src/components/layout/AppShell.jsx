import React, { useState, useEffect, useRef } from "react";
import CampusLogo from '../../assets/CampusOpslogo.svg';
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  CalendarCheck, 
  Ticket, 
  Bell, 
  User, 
  LogOut, 
  Search, 
  ChevronRight, 
  ClipboardList,
  Home,
  CheckCheck,
  Command,
  Zap
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { listNotifications, markNotificationRead, markAllNotificationsRead } from "../../api/notificationsApi";
import { getAvatarUrl } from "../../api/profileApi";
import ThemeToggle from "../common/ThemeToggle";
import clsx from "clsx";

const formatRoleLabel = (role) => {
  if (!role) return "User";
  const value = typeof role === "string" ? role : role.name;
  switch (value) {
    case "ADMIN": return "Admin";
    case "TECHNICIAN": return "Technician";
    case "USER": return "User";
    default: return "User";
  }
};

const adminItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/users", label: "User Governance", icon: Users },
  { to: "/admin/resources", label: "Resource Management", icon: Package },
  { to: "/admin/bookings", label: "Booking Approvals", icon: CalendarCheck },
  { to: "/admin/tickets", label: "Ticket Governance", icon: Ticket },
  { to: "/notifications", label: "Alerts", icon: Bell },
];

const technicianItems = [
  { to: "/technician/dashboard", label: "Maintenance Queue", icon: ClipboardList },
  { to: "/notifications", label: "Alerts", icon: Bell },
];

const navItems = [
  { to: "/welcome", label: "Home", icon: Home },
  { to: "/resources", label: "Catalogue", icon: Package },
  { to: "/my-bookings", label: "My Bookings", icon: ClipboardList },
  { to: "/tickets", label: "Support", icon: Ticket },
  { to: "/notifications", label: "Alerts", icon: Bell },
];

const DockItem = ({ to, label, icon: Icon, badgeCount }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to) && (to !== '/' || location.pathname === '/');
  
  return (
    <Link
      to={to}
      className={clsx(
        "relative rounded-[1.25rem] w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center transition-all duration-400 group border shrink-0 backdrop-blur-xl",
        isActive 
          ? "bg-[var(--color-primary)] border-[var(--color-primary-border)] shadow-glow -translate-y-3" 
          : "bg-[var(--theme-dock-item)] border-transparent hover:bg-[var(--theme-dock-item-hover)] hover:border-[var(--color-border)] hover:shadow-glass hover:-translate-y-2"
      )}
    >
      <Icon className={clsx(
        "w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 transition-all duration-300", 
        isActive ? "text-[var(--theme-btn-text)] scale-110" : "text-[var(--color-muted)] group-hover:text-[var(--color-text)]"
      )} />
      
      {/* Tooltip */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-[var(--color-text)] backdrop-blur-md text-[var(--color-bg)] text-[10px] font-black uppercase tracking-[0.2em] rounded-xl opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none whitespace-nowrap shadow-premium z-50">
        {label}
      </div>

      {/* Indicator Dot */}
      {isActive && (
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[var(--color-primary)] rounded-full shadow-[0_0_10px_2px_var(--shadow-glow)]" />
      )}

      {/* Badges (e.g., Notifications) */}
      {badgeCount > 0 && (
         <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-[10px] font-black text-white shadow-lg border border-white/20 animate-pulse">
           {badgeCount > 9 ? "9+" : badgeCount}
         </span>
      )}
    </Link>
  );
};

export function AppShell() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role?.name === "ADMIN" || user?.role === "ADMIN";
  const isTechnician = user?.role?.name === "TECHNICIAN" || user?.role === "TECHNICIAN";
  const location = useLocation();
  const navigate = useNavigate();
  
  const [notiOpen, setNotiOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const notiRef = useRef(null);

  const getCurrentPage = () => {
    const path = location.pathname.split("/").filter(Boolean);
    if (path.length === 0) return "Dashboard Space";
    const last = path[path.length - 1];
    return last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ");
  };

  useEffect(() => {
    let alive = true;
    const fetchNotis = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const d = await listNotifications({ page: 0, size: 5 });
        if (alive) {
          setNotifications(d?.content || []);
          setUnreadCount(d?.content?.filter((x) => !x.read).length || 0);
        }
      } catch (e) {
        if (alive) {
          setNotifications([]);
          setUnreadCount(0);
        }
      }
    };

    if (user && localStorage.getItem("token")) {
      fetchNotis();
      const interval = setInterval(fetchNotis, 30000);
      return () => {
        alive = false;
        clearInterval(interval);
      };
    }
    return () => { alive = false; };
  }, [user, location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notiRef.current && !notiRef.current.contains(event.target)) {
        setNotiOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      const updated = notifications.map((n) => ({ ...n, read: true }));
      setNotifications(updated);
      setUnreadCount(0);
    } catch (err) {}
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const currentNavItems = isAdmin ? adminItems : (isTechnician ? technicianItems : navItems);

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden font-sans bg-transparent">
      {/* Ambient Cyber Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px', color: 'var(--color-text)' }} />

      {/* Floating Command Bar (Header) */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl h-20 glass-panel z-50 flex items-center justify-between px-4 sm:px-8">
        
        {/* Logo & Breadcrumb */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-alt)] border border-[var(--color-border)] flex items-center justify-center shadow-inner group-hover:border-[var(--color-primary)] transition-colors">
               <img src={CampusLogo} alt="Logo" className="w-7 h-7 object-contain group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-black text-[var(--color-text)] tracking-tighter leading-none">Nexus Protocol</div>
              <div className="text-[9px] font-black text-[var(--color-primary)] uppercase tracking-[0.3em] mt-1">{formatRoleLabel(user?.role)}</div>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-3 pl-6 border-l border-[var(--color-border)]">
            <div className="flex items-center gap-2 px-4 py-2 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] cursor-pointer hover:bg-[var(--color-surface-soft)] transition-colors">
              <Command className="w-3.5 h-3.5 text-[var(--color-muted)]" />
              <Search className="w-3.5 h-3.5 text-[var(--color-muted)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-muted)] mt-0.5 ml-1">Command</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
            <div className="text-xs font-black uppercase tracking-widest bg-[var(--color-primary-soft)] px-4 py-2 rounded-xl text-[var(--color-primary)] border border-[var(--color-primary-border)]">
              {getCurrentPage()}
            </div>
          </div>
        </div>

        {/* Global Controls & Identity */}
        <div className="flex items-center gap-4">
           
           {/* Theme Toggle */}
           <ThemeToggle />

           {/* Notification Center */}
           <div className="relative" ref={notiRef}>
             <button
                type="button"
                className={clsx(
                  "relative p-3.5 rounded-2xl transition-all duration-300 border flex items-center justify-center",
                  notiOpen 
                    ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)] border-[var(--color-primary-border)] shadow-glow" 
                    : "text-[var(--color-muted)] bg-[var(--color-bg-alt)] border-[var(--color-border)] hover:border-[var(--color-primary-border)] hover:text-[var(--color-text)]"
                )}
                onClick={() => setNotiOpen(!notiOpen)}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-lg bg-[var(--color-secondary)] text-[10px] font-black text-white shadow-lg animate-bounce">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>

              {/* Glass Dropdown */}
              {notiOpen && (
                <div className="absolute right-0 mt-6 w-80 sm:w-96 glass-surface rounded-[2rem] overflow-hidden animate-in fade-in zoom-in-95 duration-300 z-50">
                  <div className="px-6 py-5 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-bg-alt)]">
                    <div>
                      <h4 className="text-sm font-black text-[var(--color-text)] tracking-tight">Signal Stream</h4>
                      <p className="text-[9px] font-black text-[var(--color-primary)] uppercase tracking-[0.2em] mt-1">Real-time alerts</p>
                    </div>
                    {unreadCount > 0 && (
                      <button onClick={handleMarkAllRead} className="flex items-center gap-1.5 px-3 py-2 bg-[var(--color-primary)] text-[var(--theme-btn-text)] text-[9px] font-black uppercase tracking-[0.2em] rounded-xl hover:shadow-glow transition-all">
                        <CheckCheck className="w-3.5 h-3.5" /> Acknowledge All
                      </button>
                    )}
                  </div>
                  
                  <div className="max-h-[400px] overflow-y-auto custom-scrollbar bg-[var(--color-surface)]">
                    {notifications.length ? (
                      <div className="divide-y divide-[var(--color-border)]">
                        {notifications.map((n) => (
                          <Link
                            key={n.id}
                            to="/notifications"
                            onClick={() => setNotiOpen(false)}
                            className={clsx(
                              "block px-6 py-5 transition-all duration-300 hover:bg-[var(--color-surface-soft)]",
                              !n.read && "bg-[var(--color-primary-soft)] border-l-2 border-[var(--color-primary)]"
                            )}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className={clsx("text-sm font-black tracking-tight", n.read ? "text-[var(--color-text-secondary)]" : "text-[var(--color-text)]")}>
                                {n.title}
                              </div>
                              {!n.read && <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0 shadow-glow" />}
                            </div>
                            <p className="mt-2 text-[11px] text-[var(--color-muted)] font-bold line-clamp-2 leading-relaxed">
                              {n.message}
                            </p>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="py-16 text-center">
                        <div className="w-16 h-16 bg-[var(--color-surface)] rounded-full flex items-center justify-center mx-auto mb-4 border border-[var(--color-border)] shadow-inner">
                          <Zap className="w-8 h-8 text-[var(--color-muted)] opacity-50" />
                        </div>
                        <p className="text-[10px] font-black text-[var(--color-muted)] uppercase tracking-[0.3em]">Channel Clear</p>
                      </div>
                    )}
                  </div>
                  
                  <Link to="/notifications" onClick={() => setNotiOpen(false)} className="block py-5 text-center text-[10px] font-black text-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] transition-colors border-t border-[var(--color-border)] uppercase tracking-[0.2em] bg-[var(--color-bg-alt)]">
                    Enter Intelligence Center
                  </Link>
                </div>
              )}
           </div>

           {/* User Profile Hook */}
           <div className="flex items-center gap-1 sm:gap-2 bg-[var(--color-bg-alt)] rounded-[1.5rem] border border-[var(--color-border)] p-1.5 sm:pr-4 shadow-inner">
              <Link to="/profile" className="w-10 h-10 sm:w-11 sm:h-11 rounded-[1.125rem] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--theme-btn-text)] transition-all duration-300 overflow-hidden shrink-0 shadow-sm">
                {user?.avatarUrl ? (
                  <img src={getAvatarUrl(user.avatarUrl)} alt="" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </Link>
              <div className="hidden sm:block px-2">
                 <div className="text-xs font-black text-[var(--color-text)] truncate max-w-[100px]">{user?.fullName?.split(" ")[0] || "User"}</div>
                 <div className="text-[9px] font-black text-[var(--color-muted)] uppercase tracking-[0.2em] mt-0.5">Online</div>
              </div>
              <button onClick={handleLogout} className="ml-2 p-2.5 text-[var(--color-muted)] hover:text-error hover:bg-error/10 rounded-xl transition-all" title="Disconnect Session">
                <LogOut className="w-4 h-4" />
              </button>
           </div>
        </div>
      </header>

      {/* Main Workspace Canvas */}
      <main className="flex-1 w-full mx-auto mt-32 mb-32 overflow-y-auto custom-scrollbar relative z-10 px-4 sm:px-8 lg:px-12 animate-fade-in-up">
        <Outlet />
      </main>

      {/* Mac-OS Style Floating Navigation Dock */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 transition-transform duration-500 hover:scale-[1.02] max-w-[95vw] overflow-x-auto no-scrollbar rounded-[2rem]">
        <nav className="glass-surface p-2 sm:p-3 flex items-center gap-1 sm:gap-3 w-max mx-auto">
          {currentNavItems.map((item) => (
            <DockItem 
              key={item.to} 
              {...item} 
              badgeCount={item.to === '/notifications' ? unreadCount : 0} 
            />
          ))}
        </nav>
      </div>

    </div>
  );
}
