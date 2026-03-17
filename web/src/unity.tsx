import { Unity, useUnityContext } from "react-unity-webgl";

export function UnityCanvas() {
  const { unityProvider } = useUnityContext({
    loaderUrl: `/build/blueprint2.loader.js`,
    dataUrl: `/build/blueprint2.data`,
    frameworkUrl: `/build/blueprint2.framework.js`,
    codeUrl: `/build/blueprint2.wasm`,
    streamingAssetsUrl: `${import.meta.env.BASE_URL}StreamingAssets`
  });

  return <Unity unityProvider={unityProvider} style={{ width: "100%", height: "100%" }} />
}
