import { useState } from "react"
import { useAppStore } from "./store"
import { Label } from "@heroui/react"

export default function AuthNavbar() {
  // 1. useActionState handles the user data, the submission function, and loading state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { project, user, openSignup, openLogin, setUser, setToken, setProject } = useAppStore();

  const handleSubmit = (formData: FormData) => {
    const data = Object.fromEntries(formData);
    console.log(data)
    if (data.intent == "logout") {
      setUser(null)
      setToken(null)
      setProject(null)
    }
  };

  // 2. React 19 Ref Cleanup: Attach & detach event listeners directly in the ref callback
  const menuRef = (node: HTMLDivElement | null) => {
    if (!node) return;
    const handler = (e: MouseEvent) => {
      if (!node.contains(e.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-1 py-1 
                    bg-[#666666]">
      <div className="flex-1 flex justify-start">
        {project && (
          <Label className="font-large text-white">
            Current Project: {project}
          </Label>
        )}
      </div>
      <form action={handleSubmit} className="flex items-center gap-3">
        {!user ? (
          <>
            <input type="hidden" name="intent" value="login" />
            <button
              type="button"
              onClick={openLogin}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                // Calling directly avoids the React 19 Action/Transition delay
                openSignup();
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm"
            >
              Sign up
            </button>
          </>
        ) : (
          <div className="relative " ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 border-2 border-transparent hover:border-indigo-300 transition-all"
            >
              <span className="text-sm font-bold text-indigo-700">
                {user.alias?.charAt(0)}
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
                <div className="px-4 py-2 mb-1 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{user.username}</p>
                  <p className="text-xs text-slate-500">{user.alias}</p>
                </div>
                <input type="hidden" name="intent" value="logout" />
                <button
                  type="submit"
                  className="w-full text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        )}
      </form>


    </nav>
  );
}
