import { model, Schema, Types } from "mongoose";

const eventSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 150,
    },
    description: {
      type: String,
      required: true,
      minlength: 20,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "La capacidad debe ser un entero",
      },
      },

    price: {
      type: Number,
      min: 0,
      default: 0,
    },
    
    status: {
      type: String,
      enum: ["scheduled", "cancelled", "finished"],
      default: "scheduled",
    },

    location: {
      venue: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 100,
      },

      address: {
        type: String,
        required: true,
        minlength: 5,
        maxlength: 150,
      },
      city: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50,
      },
    },
 
    organizer: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },

    categories: [
      {
        type: Types.ObjectId,
        ref: "Category",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

eventSchema.pre("validate", function () {
  if (this.startDate && this.endDate && this.endDate <= this.startDate) {
    this.invalidate(
      "endDate",
      "La fecha de fin debe ser posterior a la de inicio",
    );
  }
});

export const EventModel = model("Event", eventSchema);