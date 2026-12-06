import type { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import {
  openAppSettings,
  useCameraPermissionStatus,
  useLocationPermissionStatus,
  usePhotosPermissionStatus,
} from '../services/permissionsService';

export type PermissionStatus = 'granted' | 'denied' | 'undetermined' | 'loading';

export type PermissionOverviewItem = {
  key: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  description: string;
  status: PermissionStatus;
};

const toStatus = (response: { status: string } | null): PermissionStatus => {
  if (!response) {
    return 'loading';
  }
  if (response.status === 'granted' || response.status === 'denied') {
    return response.status;
  }
  return 'undetermined';
};

/** État des permissions utilisées par l'app, rafraîchi au retour des Réglages. */
export const usePermissionsOverview = () => {
  const [camera, , getCamera] = useCameraPermissionStatus();
  const [location, , getLocation] = useLocationPermissionStatus();
  const [photos, , getPhotos] = usePhotosPermissionStatus();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void getCamera();
        void getLocation();
        void getPhotos();
      }
    });
    return () => subscription.remove();
  }, [getCamera, getLocation, getPhotos]);

  const items: PermissionOverviewItem[] = [
    {
      key: 'camera',
      icon: 'camera-outline',
      title: 'Caméra',
      description: 'Réalité augmentée, scan des QR codes et photo de profil.',
      status: toStatus(camera),
    },
    {
      key: 'location',
      icon: 'map-marker-outline',
      title: 'Position',
      description: 'Vérifier que les joueurs sont bien autour de la même table.',
      status: toStatus(location),
    },
    {
      key: 'photos',
      icon: 'image-outline',
      title: 'Photos',
      description: 'Choisir une photo de profil dans ta galerie.',
      status: toStatus(photos),
    },
  ];

  return {
    items,
    openAppSettings,
  };
};
