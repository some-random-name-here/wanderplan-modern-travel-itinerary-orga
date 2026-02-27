
        import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Switch, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@heroui/react";
import {
  HomeIcon,
  MapIcon,
  UserIcon,
  Cog6ToothIcon,
  BellIcon,
  MagnifyingGlassIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);

  const navItems = [
  { to: "/", label: "Home", icon: <HomeIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: "/trips", label: "Trips", icon: <MapIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: "/profile", label: "Profile", icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: "/settings", label: "Settings", icon: <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  ];

  function onSearchChange(val){
  setSearch(val);
  }

  function onThemeToggle(val){
  setIsLight(val);
  }

  function onNotificationsClick(){
  // Placeholder for notifications click
  }

  function onUserAction(action){
  if(action === "profile"){
  window.location.href = "/profile";
  } else if(action === "settings"){
  window.location.href = "/settings";
  }
  }

  useEffect(() => {
  if(isLight){
  document.documentElement.setAttribute('data-theme', 'light');
  } else {
  document.documentElement.removeAttribute('data-theme');
  }
  }, [isLight]);
        return (
            <div className="min-h-screen w-full flex bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md">
    <div className="px-5 py-6 border-b border-[var(--color-border)]">
    <Link to="/" className="flex items-center gap-3">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-primary">
    <span className="text-[var(--color-text)] font-bold text-base">WP</span>
    </div>
    <span className="text-[var(--color-text)] font-semibold text-sm leading-tight">WanderPlan: Modern Travel Itinerary Organizer</span>
    </Link>
    </div>
    <nav className="flex-1 overflow-y-auto py-4">
    <ul className="px-3 space-y-1">
    {navItems.map((item) => (
    <li key={item.to}>
    <NavLink to={item.to} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors duration-200 hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]">
    {item.icon}
    <span className="text-[var(--color-text)] text-sm">{item.label}</span>
    </NavLink>
    </li>
    ))}
    </ul>
    </nav>
    <div className="px-4 py-4 border-t border-[var(--color-border)]">
    <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-[var(--color-text)] text-xs">Tip: Use Tabs inside trips to jump between Overview, Timeline, Map and more.</p>
    </div>
    </div>
    </aside>

    {/* Main area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header / Top Navbar */}
    <Navbar maxWidth="xl" isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen} className="sticky top-0 z-40 mx-0 px-2 backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border-b border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <Link to="/" className="flex items-center gap-2">
    <div className="w-7 h-7 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
    <span className="text-[var(--color-text)] font-bold text-xs">WP</span>
    </div>
    <span className="text-[var(--color-text)] font-semibold text-sm">WanderPlan</span>
    </Link>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent className="hidden md:flex gap-3" justify="center">
    <div className="hidden lg:flex items-center">
    <Input
    aria-label="Search trips"
    placeholder="Search trips, places, documents..."
    value={search}
    onValueChange={onSearchChange}
    classNames={{
    base: "w-[360px]",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-xl shadow-sm py-1",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </div>
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2 pr-2">
    <Switch
    aria-label="Toggle theme"
    isSelected={isLight}
    onValueChange={onThemeToggle}
    size="sm"
    color="secondary"
    />
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" isIconOnly className="rounded-xl">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
    <DropdownItem key="none" className="text-[var(--color-text)]">No new notifications</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="rounded-xl px-2">
    <div className="flex items-center gap-2">
    <Avatar name="Traveler" className="w-7 h-7" />
    <span className="hidden md:block text-[var(--color-text)] text-sm">You</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]" onPress={() => onUserAction("profile")}>
    Profile
    </DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]" onPress={() => onUserAction("settings")}>
    Settings
    </DropdownItem>
    <DropdownItem key="logout" className="text-danger" color="danger" onPress={() => onUserAction("logout")}>
    Logout
    </DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)]/90 backdrop-blur-md border-t border-[var(--color-border)]">
    {navItems.map((item) => (
    <NavbarMenuItem key={item.to}>
    <Link to={item.to} className="flex items-center gap-3 text-[var(--color-text)] py-2">
    {item.icon}
    <span className="text-[var(--color-text)]">{item.label}</span>
    </Link>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    <main className="flex-1 w-full">
    {children}
    </main>
    </div>
    </div>
        );
        }
