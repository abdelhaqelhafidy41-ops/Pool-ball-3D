import { App as CapApp } from '@capacitor/app';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { soundEngine } from '../game/utils/SoundEngine';
import { multiplayerManager } from '../multiplayer/MultiplayerManager';
import { useGameStore } from '../store/useGameStore';

export function isNativeAndroid(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export async function setNativeImmersiveFullscreen(enabled: boolean): Promise<void> {
  if (!isNativeAndroid()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: true });
    await StatusBar.setStyle({ style: Style.Dark });
    if (enabled) {
      await StatusBar.hide();
    } else {
      await StatusBar.show();
    }
  } catch {
    // Ignore status bar plugin errors on unsupported devices
  }
}

export function exitAndroidApp(): void {
  if (!isNativeAndroid()) return;
  void CapApp.exitApp().catch(() => {});
}

export interface AndroidBridgeHandlers {
  getExitConfirmOpen: () => boolean;
  setExitConfirmOpen: (open: boolean) => void;
  exitReplay: () => void;
}

export function setupAndroidAppBridge(handlers: AndroidBridgeHandlers): () => void {
  const handles: PluginListenerHandle[] = [];
  let disposed = false;

  const onOnline = () => {
    multiplayerManager.handleAppResumed();
  };
  window.addEventListener('online', onOnline);

  if (isNativeAndroid()) {
    void setNativeImmersiveFullscreen(useGameStore.getState().screen === 'playing');

    void CapApp.addListener('backButton', () => {
      if (handlers.getExitConfirmOpen()) {
        handlers.setExitConfirmOpen(false);
        return;
      }

      const s = useGameStore.getState();
      if (s.roomChatOpen) {
        s.setRoomChatOpen(false);
        return;
      }
      if (s.settingsOpen) {
        s.setSettingsOpen(false);
        return;
      }
      if (s.onlineLobbyOpen) {
        s.closeOnlineLobby();
        return;
      }
      if (s.progressionModalOpen) {
        s.closeProgressionModal();
        return;
      }
      if (s.socialModalOpen) {
        s.closeSocialModal();
        return;
      }
      if (s.storeModalOpen) {
        s.closeStoreModal();
        return;
      }
      if (s.tournamentModalOpen) {
        s.closeTournamentModal();
        return;
      }
      if (s.battlePassModalOpen) {
        s.closeBattlePassModal();
        return;
      }
      if (s.clubLeagueModalOpen) {
        s.closeClubLeagueModal();
        return;
      }
      if (s.replayActive) {
        handlers.exitReplay();
        return;
      }
      if (s.screen === 'playing') {
        if (s.onlineSpectating) {
          multiplayerManager.leaveSpectatorMode();
        } else if (s.matchConfig.opponentType === 'online') {
          multiplayerManager.leaveMatchOrRoom();
        } else {
          s.setScreen('menu');
        }
        return;
      }

      handlers.setExitConfirmOpen(true);
    }).then((h) => {
      if (disposed) {
        void h.remove();
      } else {
        handles.push(h);
      }
    });

    void CapApp.addListener('appStateChange', ({ isActive }) => {
      if (!isActive) {
        soundEngine.pauseForBackground();
        return;
      }
      soundEngine.resumeFromBackground();
      multiplayerManager.handleAppResumed();
      const s = useGameStore.getState();
      void setNativeImmersiveFullscreen(s.screen === 'playing' || s.isFullscreen);
      window.dispatchEvent(new Event('resize'));
    }).then((h) => {
      if (disposed) {
        void h.remove();
      } else {
        handles.push(h);
      }
    });
  }

  return () => {
    disposed = true;
    window.removeEventListener('online', onOnline);
    for (const h of handles) {
      void h.remove();
    }
  };
}
