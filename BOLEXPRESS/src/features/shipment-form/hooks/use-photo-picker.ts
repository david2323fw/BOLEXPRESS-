import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Platform } from 'react-native';

import { showAlert, showDialog, showToast } from '@/components/feedback';

export const MAX_PACKAGE_PHOTOS = 3;

export type PackagePhoto = {
  uri: string;
  width: number;
  height: number;
  fileName?: string | null;
  mimeType?: string;
  /** Sólo en web: el File original, útil para subirlo con FormData. */
  file?: File;
};

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 0.7,
};

function toPackagePhoto(asset: ImagePicker.ImagePickerAsset): PackagePhoto {
  return {
    uri: asset.uri,
    width: asset.width,
    height: asset.height,
    fileName: asset.fileName,
    mimeType: asset.mimeType,
    file: asset.file,
  };
}

type Options = {
  galleryOnly?: boolean;
};

/** Estado y acciones para adjuntar fotos del paquete. */
export function usePhotoPicker({ galleryOnly = false }: Options = {}) {
  const [photos, setPhotos] = useState<PackagePhoto[]>([]);
  const remaining = MAX_PACKAGE_PHOTOS - photos.length;

  const addAssets = (result: ImagePicker.ImagePickerResult) => {
    if (result.canceled) return;
    const picked = result.assets.map(toPackagePhoto);
    setPhotos((current) => [...current, ...picked].slice(0, MAX_PACKAGE_PHOTOS));
  };

  const pickFromLibrary = async () => {
    // Abrir la galería no requiere permiso.
    const result = await ImagePicker.launchImageLibraryAsync({
      ...PICKER_OPTIONS,
      allowsMultipleSelection: true,
      selectionLimit: remaining,
    });
    addAssets(result);
  };

  const takePhoto = async () => {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) {
      showAlert('Permiso necesario', 'Activa el acceso a la cámara para tomar una foto del paquete.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
    addAssets(result);
  };

  const addPhoto = () => {
    if (remaining <= 0) {
      showToast(`Puedes adjuntar hasta ${MAX_PACKAGE_PHOTOS} fotos.`, {
        type: 'error',
        title: 'Límite alcanzado',
      });
      return;
    }

    if (galleryOnly || Platform.OS === 'web') {
      pickFromLibrary();
      return;
    }

    showDialog({
      title: 'Agregar fotografía',
      message: '¿De dónde quieres obtener la foto?',
      icon: 'package',
      actions: [
        { label: 'GALERÍA', style: 'primary', onPress: pickFromLibrary },
        { label: 'CÁMARA', style: 'primary', onPress: takePhoto },
        { label: 'Cancelar', style: 'cancel' },
      ],
    });
  };

  const removePhoto = (uri: string) => {
    setPhotos((current) => current.filter((photo) => photo.uri !== uri));
  };

  return {
    photos,
    addPhoto,
    removePhoto,
    clear: () => setPhotos([]),
    canAddMore: remaining > 0,
  };
}
