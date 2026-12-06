import { useCameraPermissions } from 'expo-camera';
import { useMediaLibraryPermissions } from 'expo-image-picker';
import { useForegroundPermissions } from 'expo-location';
import { Linking } from 'react-native';

// Lecture seule : ces hooks lisent l'état des permissions sans jamais les demander
export const useCameraPermissionStatus = () =>
  useCameraPermissions({
    get: true,
    request: false,
  });
export const useLocationPermissionStatus = () =>
  useForegroundPermissions({
    get: true,
    request: false,
  });
export const usePhotosPermissionStatus = () =>
  useMediaLibraryPermissions({
    get: true,
    request: false,
  });

export const openAppSettings = () => Linking.openSettings();
