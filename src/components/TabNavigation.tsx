"use client";

import { Fragment, ReactNode } from "react";

type Tab = {
  id: string;
  label: string;
  icon?: ReactNode;
};

type TabNavigationProps = {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
};

export const TabNavigation = ({ tabs, activeTab, onTabChange }: TabNavigationProps) => {
  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <Fragment key={tab.id}>
            <button
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors md:px-6 md:py-2.5 md:text-base ${
                isActive
                  ? "border-accent-orange bg-accent-orange/20 text-white shadow-glow"
                  : "border-white/10 bg-white/5 text-white/60 hover:text-white"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
};
