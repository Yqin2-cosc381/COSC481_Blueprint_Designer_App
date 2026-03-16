import { useState, useRef, useEffect, useActionState } from "react"
import { Tabs, Tab, TabList, ListBox, ListBoxItem, Label, Form, Input, Button } from "@heroui/react"
import { Files, FolderOpen, Save, Redo, Undo } from "lucide-react"
import axois_api from './service/axios_instance'
import { useAppStore } from "./store";
const API_URL = import.meta.env.VITE_API_URL;

export default function VSCodeSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCreatingProjectError,setIsCreatingProjectError] = useState<boolean>(false)
  const [selectedTab, setSelectedTab] = useState<string | undefined>("none");
  const { setProject } = useAppStore();
  const [projects, setProjects] = useState<{ id: string; name: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // 3. If the click is NOT inside the sidebar, reset the state
      
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
        setSelectedTab("none");
        setIsCreatingProjectError(false)
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (selectedTab === "Load") {
      const fetchProjects = async () => {
        setIsLoading(true);
        try {
          const response = await axois_api.get(`${API_URL}/project/list`);
          // Assuming response.data is an array of projects
          setProjects(response.data);
        } catch (e) {
          console.error("Failed to fetch projects", e);
          setProjects([])
        } finally {
          setIsLoading(false);
        }
      };
      fetchProjects();
    }
  }, [selectedTab]);

  const handleSelectionChange = (key: string | number) => {
    const stringKey = String(key);

    // If clicking the same tab, toggle expansion
    if (selectedTab === stringKey) {
      setIsExpanded(!isExpanded);
    } else {
      setSelectedTab(stringKey);
      setIsExpanded(true);
    }
  };

  const handleNewAction = async (_prevState: any, formData: FormData) => {
    const data = Object.fromEntries(formData);
    try {
      const project = await axois_api.post(`${API_URL}/project/create`, {
        name: data.project
      })
      if (project) {
        setProject(project.data.name)
        setIsCreatingProjectError(false)
        setIsExpanded(false);
        setSelectedTab("none");
        return { success: true };
      }
    } catch (e:any) {
      console.log(`error:${e.message}`)
      setIsCreatingProjectError(true)
    }
    return { success: false };
  };
  const [_state, formAction, _isPending] = useActionState(handleNewAction, null);

  return (
    <div ref={sidebarRef} className="flex h-screen  bg-[#1e1e1e] text-[#cccccc] font-sans">
      {/* 1. Activity Bar (The Icon Strip) */}
      <Tabs
        orientation="vertical"
        aria-label="Activity Bar"
        className="flex h-full "
        selectedKey={selectedTab}
        onSelectionChange={handleSelectionChange}
      >
        <Tabs.ListContainer>
          <TabList aria-label="Vertical tabs" className="flex h-full w-full w-[50px] bg-[#333333] border-r border-[#2b2b2b] flex flex-col items-start p-0 gap-0">
            <Tab id="New" className="h-12 w-full flex items-center justify-center rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
              <Files size={24} className="text-gray-400 group-data-[selected=true]:text-white" />
              New

            </Tab>
            <Tab id="Load" className="h-12 w-full rounded-none border-l-2 border-transparent data-[selected=true]:border-white data-[selected=true]:text-white">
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
        {isExpanded && selectedTab && ["New", "Load"].includes(selectedTab) && (
          <Tabs.Panel id={selectedTab} className="p-0 m-0">
            <div className="w-64 h-full bg-[#252526] border-r border-[#2b2b2b] flex flex-col">
              <div className="p-3 uppercase text-[11px] font-bold tracking-wider text-gray-500">
                {selectedTab}
              </div>
              {selectedTab === "New" && (
                <Form action={formAction}>
                  <div className="flex flex-col gap-1">
                    <Label htmlFor="input-type-user">Project Name</Label>
                    <Input required id="input-type-user" placeholder="Please Enter a Project Name" name="project" />
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    className="flex justify-start mt-2 px-6"
                  >
                    Create
                  </Button>
                  {isCreatingProjectError&&(
                    <Label className="text-red-500 flex justify-start">
                      Can't Create Project!
                    </Label>
                  )}
                </Form>
              )}
              {selectedTab === "Load" && (
                <div className="flex flex-col">
                  {isLoading ? (
                    <p className="px-4 py-2 text-xs text-gray-500">Loading projects...</p>
                  ) : (
                    <ListBox
                      aria-label="Open Project"
                      variant="default"
                      className="p-0 bg-transparent gap-0"
                      onAction={(key) => {
                        const stringKey = String(key);
                        const selected = projects.find(p => p.name === stringKey);
                        console.log(key)
                        if (selected) setProject(selected.name);
                        setIsExpanded(false);
                        setSelectedTab("none");
                      }}
                    >
                      {projects.map((proj) => (
                        <ListBoxItem
                          key={proj.name}
                          id={proj.name} 
                          textValue={proj.name}
                          className="px-4 py-1  rounded-none data-[hover=true]:!bg-[#2a2d2e] data-[selected=true]:!bg-[#37373d] data-[hover=true]:!text-red-500 text-[13px]"
                        >
                          {proj.name}
                        </ListBoxItem>
                      ))}
                    </ListBox>
                  )}
                  {projects.length === 0 && !isLoading && (
                    <p className="px-4 py-2 text-xs text-gray-500">No projects found.</p>
                  )}
                </div>
              )}
            </div>
          </Tabs.Panel>)}
      </Tabs>
    </div>
  );
}
