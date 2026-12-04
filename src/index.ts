import { getApplicationBuildVersion, getApplicationVersion, getSdkVersion, getSemverSdkVersion, isAndroid, isDev, isIos, isWeb } from "./env";
import { gameLaunchConfig, getIsDemoMode, getSessionId, getApiBaseUrl, getTextWritingDir, getPlatform } from "./gameLaunchConfig";
import {
    getDynamicResourceAsset,
    getDynamicResourceAssetExtByUri,
    getDynamicResourceFont,
    getProjectFontFamilyStylesheet,
    dynamicResourceAssets,
    dynamicResourceFonts,
    staticResourcesImagePlaceholders,
    StaticResourceList,
} from "./gameResources";
import { sendIasApiRequest } from "./iasApi";
import { gameLocalData } from "./localData";
import { closeGameReader, createSdkApi, reloadGameReader } from "./sdkApi";
import { gameLoadedSdkCallback, gameLoadFailedSdkCallback, gameShouldForegroundCallback, gameOnForeground } from "./sdkApi/initGame";
import { openUrl } from "./sdkApi/openUrl";
import { shareText, shareUrl, shareFiles, share } from "./sdkApi/share";
import { vibrate } from "./sdkApi/vibrate";
import { ScreenOrientation, Placeholder, PlaceholderType, GameLaunchConfig, CloseButtonBehavior, Platform } from "./gameLaunchConfig.h";
import { fetchLocalFile, convertLocalFileUriToRemoteFileUri } from "./sdkApi/fetchLocalFile";

import { openStory } from "./sdkApi/openStory";
import { openGameInstance } from "./sdkApi/openGameInstance";
import { eventGame } from "./sdkApi/events";

import { ResourceManager } from "./ResourceManager";
import { hasFilePickerApi, openFilePicker } from "./sdkApi/filePicker";
import { FilePickerResultType, isFilePickerResultFileList, isFilePickerResultLocalFileList, isLocalFile } from "./sdkApi/filePicker.h";

import { logError, logWarning } from "./eventLogger";
import { UserAccelerationSensor } from "./sdkApi/UserAccelerationSensor";
import { base64url_decode } from "./helpers/base64urlDecode";
import { writeTextToClipboard } from "./sdkApi/clipboard";
import { showTextInput, hasTextInputApi } from "./sdkApi/textInput";

export type { OpenFilePickerProps, SDKFileResponse, LocalFile, LocalFileList, FilePickerResultPayload, FilePickerResult } from "./sdkApi/filePicker.h";

export type { PrimaryFontVariants as SDKPrimaryFontVariants, SecondaryFontVariants as SDKSecondaryFontVariants } from "./gameResources";
export type { OpenUrlOptions as SDKOpenUrlOptions } from "./sdkApi/openUrl.h";
export type { RequestInfo as APIRequestInfo, Response as APIResponse } from "./iasApi";

export type { Placeholder, GameLaunchConfig };

export type { ProjectFontFamily } from "./gameResources";
export type { ResourceInterface } from "./ResourceManager";

export type { OpenStoryOptions } from "./sdkApi/openStory.h";
export type { OpenGameInstanceOptions } from "./sdkApi/openGameInstance.h";
export type { FetchLocalFileOptions } from "./sdkApi/fetchLocalFile";
export type { SDKGameResource, SDKGameResourceForCache } from "./sdkApi/gameResourcesCache.h";

export {
    createSdkApi,
    closeGameReader,
    gameLoadedSdkCallback,
    gameLoadFailedSdkCallback,
    gameLaunchConfig,
    isIos,
    isWeb,
    isAndroid,
    isDev,
    getSdkVersion,
    getSemverSdkVersion,
    gameLocalData,
    sendIasApiRequest,
    openUrl,
    shareText,
    shareUrl,
    shareFiles,
    share,
    vibrate,
    getDynamicResourceAsset,
    getDynamicResourceAssetExtByUri,
    getDynamicResourceFont,
    getProjectFontFamilyStylesheet,
    getIsDemoMode,
    getSessionId,
    getApiBaseUrl,
    getTextWritingDir,
    getPlatform,
    ScreenOrientation,
    PlaceholderType,
    CloseButtonBehavior,
    Platform,
    fetchLocalFile,
    convertLocalFileUriToRemoteFileUri,
    openStory,
    ResourceManager,
    dynamicResourceAssets,
    dynamicResourceFonts,
    staticResourcesImagePlaceholders,
    StaticResourceList,
    eventGame,
    reloadGameReader,
    openFilePicker,
    FilePickerResultType,
    isFilePickerResultFileList,
    isFilePickerResultLocalFileList,
    isLocalFile,
    hasFilePickerApi,
    gameShouldForegroundCallback,
    gameOnForeground,
    getApplicationVersion,
    getApplicationBuildVersion,
    openGameInstance,
    logError,
    logWarning,
    UserAccelerationSensor,
    base64url_decode,
    writeTextToClipboard,
    showTextInput,
    hasTextInputApi,
};

const GameCenterApi = {
    createSdkApi,
    closeGameReader,
    gameLoadedSdkCallback,
    gameLoadFailedSdkCallback,
    gameLaunchConfig,
    isIos,
    isWeb,
    isAndroid,
    isDev,
    getSdkVersion,
    getSemverSdkVersion,
    gameLocalData,
    sendIasApiRequest,
    openUrl,
    shareText,
    shareUrl,
    shareFiles,
    share,
    vibrate,
    getDynamicResourceAsset,
    getDynamicResourceAssetExtByUri,
    getDynamicResourceFont,
    getProjectFontFamilyStylesheet,
    getIsDemoMode,
    getSessionId,
    getApiBaseUrl,
    getTextWritingDir,
    getPlatform,
    ScreenOrientation,
    PlaceholderType,
    CloseButtonBehavior,
    Platform,
    fetchLocalFile,
    convertLocalFileUriToRemoteFileUri,
    openStory,
    ResourceManager,
    dynamicResourceAssets,
    dynamicResourceFonts,
    staticResourcesImagePlaceholders,
    StaticResourceList,
    eventGame,
    reloadGameReader,
    openFilePicker,
    FilePickerResultType,
    isFilePickerResultFileList,
    isFilePickerResultLocalFileList,
    isLocalFile,
    hasFilePickerApi,
    gameShouldForegroundCallback,
    gameOnForeground,
    getApplicationVersion,
    getApplicationBuildVersion,
    openGameInstance,
    logError,
    logWarning,
    UserAccelerationSensor,
    base64url_decode,
    writeTextToClipboard,
    showTextInput,
    hasTextInputApi,
};

export { GameCenterApi as default };

export { TraceablePromise } from "./TraceablePromise";

// export { Placeholder as default};

// types
// placeholders
// network
