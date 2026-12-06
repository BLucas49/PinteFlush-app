import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

import { AppError } from '@/shared/lib/errors';

import { base64ToBytes } from '../utils/base64';

export type AvatarSource = 'camera' | 'library';

const AVATAR_SIZE = 512;
const AVATAR_JPEG_QUALITY = 0.8;

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: 'images',
  allowsEditing: true,
  aspect: [1, 1],
  quality: 1,
};

/** La galerie passe par le sélecteur système (sans permission) ; la caméra demande l'accès. */
const launchPicker = async (source: AvatarSource): Promise<ImagePicker.ImagePickerResult> => {
  if (source === 'library') {
    return ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
  }
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    throw new AppError(
      'FORBIDDEN',
      permission.canAskAgain
        ? "L'accès à la caméra est nécessaire pour prendre une photo."
        : "L'accès à la caméra a été refusé. Autorise-le dans les réglages du téléphone.",
    );
  }
  return ImagePicker.launchCameraAsync(PICKER_OPTIONS);
};

/** Redimensionne l'image recadrée en carré AVATAR_SIZE et la renvoie en JPEG. */
const toAvatarJpeg = async (uri: string): Promise<Uint8Array> => {
  const context = ImageManipulator.manipulate(uri).resize({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  });
  const image = await context.renderAsync();
  try {
    const { base64 } = await image.saveAsync({
      format: SaveFormat.JPEG,
      compress: AVATAR_JPEG_QUALITY,
      base64: true,
    });
    if (!base64) {
      throw new AppError('UNKNOWN', "Impossible de préparer l'image.");
    }
    return base64ToBytes(base64);
  } finally {
    image.release();
    context.release();
  }
};

/** Ouvre la caméra ou la galerie, recadrage carré. Renvoie null si l'utilisateur annule. */
export const pickAvatarImage = async (source: AvatarSource): Promise<Uint8Array | null> => {
  const result = await launchPicker(source);
  const asset = result.canceled ? undefined : result.assets[0];
  return asset ? toAvatarJpeg(asset.uri) : null;
};
