import { Image } from 'expo-image';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

import { MAX_PACKAGE_PHOTOS, type PackagePhoto } from '../../hooks/use-photo-picker';
import { FormField } from '../form-field';
import { styles } from './styles';

type Props = {
  photos: PackagePhoto[];
  canAddMore: boolean;
  onAdd: () => void;
  onRemove: (uri: string) => void;
};

function PhotoThumbnail({ photo, onRemove }: { photo: PackagePhoto; onRemove: () => void }) {
  return (
    <View style={styles.thumbnail}>
      <Image source={{ uri: photo.uri }} style={styles.thumbnailImage} contentFit="cover" />
      <Pressable
        style={styles.removeButton}
        onPress={onRemove}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Quitar foto"
      >
        <Text style={styles.removeText}>✕</Text>
      </Pressable>
    </View>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <TouchableOpacity style={styles.box} onPress={onAdd} accessibilityRole="button">
      <Text style={styles.icon}>📷</Text>
      <Text style={styles.title}>AGREGAR FOTOGRAFÍA</Text>
      <Text style={styles.hint}>Toca para elegir una imagen (máx. {MAX_PACKAGE_PHOTOS})</Text>
    </TouchableOpacity>
  );
}

export function PhotoPicker({ photos, canAddMore, onAdd, onRemove }: Props) {
  return (
    <FormField label="Fotografía del paquete">
      {photos.length === 0 ? (
        <EmptyState onAdd={onAdd} />
      ) : (
        <>
          <View style={styles.grid}>
            {photos.map((photo) => (
              <PhotoThumbnail key={photo.uri} photo={photo} onRemove={() => onRemove(photo.uri)} />
            ))}

            {canAddMore && (
              <TouchableOpacity
                style={styles.addTile}
                onPress={onAdd}
                accessibilityRole="button"
                accessibilityLabel="Agregar otra foto"
              >
                <Text style={styles.addTileSign}>+</Text>
              </TouchableOpacity>
            )}
          </View>

          <Text style={styles.counter}>
            ✓ {photos.length} de {MAX_PACKAGE_PHOTOS} fotos agregadas
          </Text>
        </>
      )}
    </FormField>
  );
}
