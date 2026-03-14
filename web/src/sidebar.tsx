import React, { useState } from "react"
import { Tabs, Tab, TabList, ListBox, ListBoxItem } from "@heroui/react"
import { Files, FolderOpen, Save, Redo, Undo } from "lucide-react"

export default function VSCodeSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="flex h-screen  bg-[#1e1e1e] text-[#cccccc] font-sans">
      {/* 1. Activity Bar (The Icon Strip) */}
      <Tabs 
        orientation="vertical" 
        aria-label="Activity Bar"
        className="flex h-full "
      >
        <Tabs.ListContainer>
          <TabList aria-label="Vertical tabs" className="flex h-full w-full w-[50px] bg-[#333333] border-r border-[#2b2b2b] flex flex-col items-start p-0 gap-0">
            <Tab id="New" className="h-12 w-full flex items-center justify-center rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <Files size={24} className="text-gray-400 group-data-[selected=true]:text-white" />
              New
              
            </Tab>
            <Tab onClick={() => setIsExpanded(!isExpanded)} id="Load" className="h-12 w-full rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <FolderOpen size={24} />
              Load
            </Tab>
            <Tab id="Save" className="h-12 w-full rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <Save size={24} />
              Save
          
            </Tab>
            <Tab id="Undo" className="h-12 w-full rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <Redo size={24} />
              Undo
            
            </Tab>
            <Tab id="Redo" className="h-12 w-full rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <Undo size={24} />
              Redo
            </Tab>
        </TabList>
        </Tabs.ListContainer>
        
        {/* 2. Side Panel (Content Area) */}
        <Tabs.Panel id="Load" className="p-0 m-0">
          {isExpanded && (
            <div className="w-64 h-full bg-[#252526] border-r border-[#2b2b2b] flex flex-col">
              <div className="p-3 uppercase text-[11px] font-bold tracking-wider text-gray-500">
                Explorer
              </div>
              <ListBox 
                aria-label="Open Project"
                variant="default"
                className="p-0 bg-transparent gap-0"
              >
                <ListBoxItem key="src" className="px-4 py-1 rounded-none hover:bg-[#2a2d2e] data-[selected=true]:bg-[#37373d] text-[13px]">📁 src</ListBoxItem>
                <ListBoxItem key="app" className="pl-8 px-4 py-1 rounded-none hover:bg-[#2a2d2e] data-[selected=true]:bg-[#37373d] text-[13px]">⚛️ App.tsx</ListBoxItem>
                <ListBoxItem key="styles" className="pl-8 px-4 py-1 rounded-none hover:bg-[#2a2d2e] data-[selected=true]:bg-[#37373d] text-[13px]">🎨 index.css</ListBoxItem>
                <ListBoxItem key="package">📄 package.json</ListBoxItem>
              </ListBox>
            </div>
          )}
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
