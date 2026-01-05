'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { HomeIcon, RadioIcon, MailIcon, ChatIcon, CalendarIcon, InvoiceIcon, UserIcon, LockIcon, PagesIcon, DialogIcon, 
  TypographyIcon, IconsMenuIcon, CardsIcon, ComponentsIcon, FormElementsIcon, FormLayoutIcon, FormValidationIcon, FormWizardIcon, 
  TableIcon, DataGridIcon, ChartsIcon,  
  ArrowIcon} from './Icons';
import SectionSeparator from './SectionSeparator';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (path) => pathname === path || pathname.startsWith(path + '/');

  const [dashboardOpen, setDashboardOpen] = useState(true);

  return (
    <aside className="w-[260px] h-screen bg-[#F4F5FA] flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-2">
        {/* <div className="flex"> */}
          <Image src="/Logo.svg" alt="Logo" width={30} height={24} />
          <span className="text-xl font-bold tracking-[0.15px] w-36" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>MATERIO</span>
          <div style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            <input
              type="radio"
              name="choice"
              defaultChecked
              style={{ color: 'rgba(58, 53, 65, 0.87)' }}
              className="accent-inherit cursor-pointer h-4 w-4"
            />
          </div>
        {/* </div> */}
      </div>

      {/* Menu */}
      <nav className="flex-1 pr-[18px] pb-2">
        {/* Dashboards Section */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink disableLink icon={<HomeIcon />} label="Dashboards" active={isActive('/dashboard/crm') || isActive('/dashboard/analytics') || isActive('/dashboard/ecommerce')} showNew hasArrow isOpen={dashboardOpen} onArrowClick={() => setDashboardOpen((prev) => !prev)} />
          {dashboardOpen && (
            <div className="flex flex-col gap-1">
              <MenuLink href="/dashboard/crm" icon={<RadioIcon />} label="CRM" active={isActive('/dashboard/crm')} />
              <MenuLink href="/dashboard/analytics" icon={<RadioIcon />} label="Analytics" active={isActive('/dashboard/analytics')} />
              <MenuLink href="/dashboard/ecommerce" icon={<RadioIcon />} label="eCommerce" active={isActive('/dashboard/ecommerce')} />
            </div>
          )}
        </div>

        {/* Section Separator */}
        <SectionSeparator type="APPS & PAGES" />

        {/* Apps & Pages */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink disableLink href="/dashboard/email" icon={<MailIcon />} label="Email" active={isActive('/dashboard/email')} />
          <MenuLink disableLink href="/dashboard/chat" icon={<ChatIcon />} label="Chat" active={isActive('/dashboard/chat')} />
          <MenuLink disableLink href="/dashboard/calendar" icon={<CalendarIcon />} label="Calendar" active={isActive('/dashboard/calendar')} />
          <MenuLink disableLink icon={<InvoiceIcon />} label="Invoice" active={isActive('/dashboard/invoice')} hasArrow />
          <MenuLink disableLink icon={<UserIcon />} label="User" active={isActive('/dashboard/user')} hasArrow />
          <MenuLink disableLink icon={<LockIcon />} label="Roles & Permissi..." active={isActive('/dashboard/roles-permissions')} hasArrow />
          <MenuLink disableLink icon={<PagesIcon />} label="Pages" active={isActive('/dashboard/pages')} hasArrow />
          <MenuLink disableLink href="/dashboard/dialog-examples" icon={<DialogIcon />} label="Dialog Examples" active={isActive('/dashboard/dialog-examples')} />
        </div>

        {/* Section Separator */}
        <SectionSeparator type="USER INTERFACE" />

        {/* User Interface */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink disableLink href="/dashboard/typography" icon={<TypographyIcon />} label="Typography" active={isActive('/dashboard/typography')} />
          <MenuLink disableLink href="/dashboard/icons" icon={<IconsMenuIcon />} label="Icons" active={isActive('/dashboard/icons')} />
          <MenuLink disableLink icon={<CardsIcon />} label="Cards" active={isActive('/dashboard/cards')} hasArrow />
          <MenuLink disableLink icon={<ComponentsIcon />} label="Components" active={isActive('/dashboard/components')} hasArrow />
        </div>

        {/* Section Separator */}
        <SectionSeparator type="FORMS & TABLES" />

        {/* Forms & Tables */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink disableLink icon={<FormElementsIcon />} label="Form Elements" active={isActive('/dashboard/form-elements')} hasArrow />
          <MenuLink disableLink href="/dashboard/form-layout" icon={<FormLayoutIcon />} label="Form Layout" active={isActive('/dashboard/form-layout')} />
          <MenuLink disableLink href="/dashboard/form-validation" icon={<FormValidationIcon />} label="Form Validation" active={isActive('/dashboard/form-validation')} />
          <MenuLink disableLink href="/dashboard/form-wizard" icon={<FormWizardIcon />} label="Form Wizard" active={isActive('/dashboard/form-wizard')} />
          <MenuLink disableLink href="/dashboard/table" icon={<TableIcon />} label="Table" active={isActive('/dashboard/table')} />
          <MenuLink disableLink href="/dashboard/charts" icon={<DataGridIcon />} label="Charts" active={isActive('/dashboard/charts')} />
        </div>

        {/* Section Separator */}
        <SectionSeparator type="CHARTS & MISC" />

        {/* Charts & Misc */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink disableLink icon={<ChartsIcon />} label="Charts" active={isActive('/dashboard/charts')} hasArrow />
        </div>
      </nav>
    </aside>
  );
}

function MenuLink({ href, icon, label, hasArrow, active, showNew, isOpen, onArrowClick, disableLink = false }) {
  const Container = disableLink ? "div" : Link;
  return (
    <div onClick={() => {onArrowClick?.()}} className={`h-[42px] flex items-center pl-[21px] pr-3.5 rounded-r-[50px] cursor-pointer hover:bg-[rgba(58,53,65,0.08)] transition-colors ${
      active ? hasArrow ? 'bg-[rgba(58,53,65,0.08)]' : 'bg-[linear-gradient(270deg,_#9155FD_0%,_#C6A7FE_100%)] shadow-md' : ''
    }`}>
      <Container {...(!disableLink && { href })} className='flex items-center'>
        <div className="w-[34px] pr-8">
          {icon}
        </div>
        <span className={`flex-1 text-base leading-6 tracking-[0.15px] ${active ? hasArrow ? 'text-[rgba(58,53,65,0.87)]' : 'text-white' : 'text-[rgba(58,53,65,0.87)]'}`}>
          {label}
        </span>
        {showNew && (
          <div className="h-6 px-[4px] py-[3px] rounded-2xl bg-[#FF4C51] flex items-center mr-2">
            <span className="px-1.5 text-[13px] leading-[18px] tracking-[0.16px] text-white font-normal">New</span>
          </div>
        )}
      </Container>
      {hasArrow && (
        <ArrowIcon 
          className={`transition-transform ${isOpen ? "rotate-90" : ""}`}
        />
        )
      }
    </div>
  );
}
