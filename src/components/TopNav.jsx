'use client';

import { useState } from "react";
import { DarkModeIcon, NotificationIcon, SearchIcon } from "./Icons";
import { InputField } from "./GlobalComponents";

export default function TopNav() {
  const [activeSearch, setActiveSearch] = useState(false);
  return (
    <div className="flex items-center justify-between px-0 py-2 bg-[#F4F5FA]">
      <div className="flex items-center gap-4 pl-3.5">
        {activeSearch && 
          <InputField
            placeholder="Search Query"
          />
        }
        <button onClick={() => setActiveSearch((prev) => !prev)} className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <SearchIcon />
        </button>
      </div>

      <div className="flex items-center gap-0 pr-6">
        {/* Language Selector */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <img 
            src="https://flagcdn.com/w40/us.png"
            alt="US Flag"
            className="w-6 h-6 rounded-full object-fill"
          />
        </button>

        {/* Dark Mode Toggle */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <DarkModeIcon />
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <NotificationIcon />
        </button>

        {/* User Avatar */}
        <button className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 overflow-hidden">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/360608582a8bbe4dfb5910b94c5e89e2c23a58dd?width=80"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#56CA00] rounded-full border-2 border-white"></div>
        </button>
      </div>
    </div>
  );
}
