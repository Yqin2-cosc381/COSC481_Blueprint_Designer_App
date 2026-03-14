import { useActionState, useState, useRef } from "react";

interface User {
  name: string;
  email: string;
}

// Mock auth function (simulating a Server Action or API call)
async function authAction(prevState: User | null, formData: FormData): Promise<User | null> {
  await new Promise((res) => setTimeout(res, 1000)); // Simulate delay
  const intent = formData.get("intent");

  if (intent === "logout") return null;
  
  return { 
    name: "Yuechun Qin", 
    email: formData.get("email") as string || "qin2@emu.edu" 
  };
}

export default function AuthNavbar() {
  // 1. useActionState handles the user data, the submission function, and loading state
  const [user, formAction, isPending] = useActionState(authAction, null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <nav className="sticky top-0 z-50 flex items-center justify-end px-1 py-1 
                    bg-[#666666]">
      <form action={formAction} className="flex items-center gap-3">
        {!user ? (
          <>
            <input type="hidden" name="intent" value="login" />
            <button 
              type="submit" 
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50"
            >
              {isPending ? "Connecting..." : "Log in"}
            </button>
            <button 
              type="submit"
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
                {user.name.charAt(0)}
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
                <div className="px-4 py-2 mb-1 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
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
