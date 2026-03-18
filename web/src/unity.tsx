import { Unity, useUnityContext } from "react-unity-webgl";

export function UnityCanvas() {
  const { unityProvider, loadingProgression, isLoaded } = useUnityContext({
    loaderUrl: `/build/blueprint2.loader.js`,
    dataUrl: `/build/blueprint2.data`,
    frameworkUrl: `/build/blueprint2.framework.js`,
    codeUrl: `/build/blueprint2.wasm`,
    streamingAssetsUrl: `/StreamingAssets`
  });

  const progress = Math.round(loadingProgression * 100);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
      {/* 1. The Unity Component (Hidden until loaded to prevent "flicker") */}
      <Unity
        tabIndex={1}
        unityProvider={unityProvider}
        style={{
          width: "100%",
          height: "100%",
          visibility: isLoaded ? "visible" : "hidden"
        }}
      />

      {/* 2. The "Cool" Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1a1a]">

          {/* Animated Background Logo or Icon (Optional) */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-20 animate-pulse"></div>
            <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic">
              Blue Print <span className="text-blue-500">Engine</span>
            </h1>
          </div>

          {/* Progress Container */}
          <div className="w-64 md:w-96">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest animate-pulse">
                Initializing Systems...
              </span>
              <span className="text-xs font-mono text-white">{progress}%</span>
            </div>

            {/* The Progress Bar */}
            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden border border-gray-700">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-300 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-4 text-[10px] text-gray-500 text-center uppercase tracking-[0.2em]">
              Establishing Blue Print APP...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

