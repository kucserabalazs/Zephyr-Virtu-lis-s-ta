// BALATON REGATTA 2.0 – szerkesztő-segéd: a jelenet és a projekt alapbeállítása (a hídon át hívható).
//   Menü: BR2/1 Jelenet letrehozasa  – XR Origin + fejkamera (TrackedPoseDriver) + BR2Main, mentés: Assets/Scenes/BR2.unity
//   Menü: BR2/2 Projekt beallitasa   – név, csomagazonosító (külön a régi Balaton Regattától, hogy ne írja felül a szemüvegen)
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

public static class BR2SceneSetup
{
    const string ScenePath = "Assets/Scenes/BR2.unity";

    [MenuItem("BR2/1 Jelenet letrehozasa")]
    public static void BuildScene()
    {
        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        var origin = new GameObject("XR Origin");
        var offset = new GameObject("Camera Offset"); offset.transform.SetParent(origin.transform, false);
        var camGo = new GameObject("Main Camera"); camGo.tag = "MainCamera"; camGo.transform.SetParent(offset.transform, false);
        var cam = camGo.AddComponent<Camera>(); cam.nearClipPlane = 0.05f; cam.farClipPlane = 60000f;
        cam.clearFlags = CameraClearFlags.SolidColor; cam.backgroundColor = new Color(0.62f, 0.76f, 0.9f);
        camGo.AddComponent<AudioListener>();
        var tpd = camGo.AddComponent<UnityEngine.InputSystem.XR.TrackedPoseDriver>();
        tpd.positionInput = new UnityEngine.InputSystem.InputActionProperty(new UnityEngine.InputSystem.InputAction("pos", binding: "<XRHMD>/centerEyePosition"));
        tpd.rotationInput = new UnityEngine.InputSystem.InputActionProperty(new UnityEngine.InputSystem.InputAction("rot", binding: "<XRHMD>/centerEyeRotation"));
        var main = new GameObject("BR2Main");
        var src = main.AddComponent<AudioSource>(); src.playOnAwake = true; src.loop = true; src.spatialBlend = 0;
        var m = main.AddComponent<Zephyr.BR2.Three.BR2Main>();
        m.xrOrigin = origin.transform; m.headCamera = cam; m.audioSource = src;
        System.IO.Directory.CreateDirectory("Assets/Scenes");
        EditorSceneManager.SaveScene(scene, ScenePath);
        EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
        Debug.Log("BR2: jelenet kész – " + ScenePath);
    }

    [MenuItem("BR2/2 Projekt beallitasa")]
    public static void ProjectSetup()
    {
        PlayerSettings.productName = "Balaton Regatta 2.0";
        PlayerSettings.companyName = "Kucsera Balazs";
        PlayerSettings.bundleVersion = "2.0.0";
        PlayerSettings.SetApplicationIdentifier(UnityEditor.Build.NamedBuildTarget.Android, "com.kucserabalazs.balatonregatta2");
        PlayerSettings.allowUnsafeCode = true;
        AssetDatabase.SaveAssets();
        Debug.Log("BR2: projektbeállítás kész");
    }
}
// frissítés 1796954235
