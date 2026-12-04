import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 10,
  },
  shadow: {
    width: 110,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#000000',
    marginTop: -4,
  },
  road: {
    alignSelf: 'stretch',
    height: 46,
    marginTop: 10,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  truck: {
    position: 'absolute',
    bottom: 6,
    left: 0,
  },
  truckEmoji: {
    fontSize: 34,
    transform: [{ scaleX: -1 }],
  },
  roadLine: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
});
