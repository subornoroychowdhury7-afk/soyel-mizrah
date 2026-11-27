import mongoose from 'mongoose';

const audioConfigSchema = new mongoose.Schema(
  {
    configKey: { type: String, unique: true, default: 'primary-soundtrack' },
    trackTitle: { type: String, default: 'Be Intehaan' },
    artist: { type: String, default: 'Atif Aslam & Sunidhi Chauhan' },
    movie: { type: String, default: 'Race 2' },
    customAudioUrl: { type: String, default: '' },
    youtubeUrl: {
      type: String,
      default: 'https://www.youtube.com/watch?v=72kpFGVJyH8',
    },
    preferMode: {
      type: String,
      enum: ['auto', 'mp3', 'youtube'],
      default: 'auto',
    },
  },
  { timestamps: true }
);

export const AudioConfig = mongoose.model('AudioConfig', audioConfigSchema);
