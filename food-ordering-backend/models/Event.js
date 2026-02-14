import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    eventType: {
      type: String,
      required: [true, 'Event type is required'],
      enum: [
        'Birthday Party',
        'Anniversary',
        'Corporate Dinner',
        'Wedding Reception',
        'Private Gathering',
        'Other',
      ],
    },
    preferredDate: {
      type: Date,
      required: [true, 'Preferred date is required'],
    },
    guests: {
      type: Number,
      min: 1,
    },
    message: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);

export default Event;
