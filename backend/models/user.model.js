import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    role: {
        type: String,
        enum: ['tourist', 'guide', 'admin'],
        default: 'tourist',
        required: true,
    },
    profile: {
        firstName: {
            type: String,
            default: '',
        },
        lastName: {
            type: String,
            default: '',
        },
        phone: {
            type: String,
            default: '',
        },
        dateOfBirth: {
            type: Date,
        },
        location: {
            type: String,
            default: '',
        },
        bio: {
            type: String,
            default: '',
        },
        // Guide-specific fields
        experience: {
            type: Number,
            default: 0,
            min: 0,
        },
        languages: [{
            type: String,
        }],
        specializations: [{
            type: String,
        }],
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalReviews: {
            type: Number,
            default: 0,
        },
        // Tourist-specific fields
        interests: [{
            type: String,
        }],
        travelHistory: [{
            place: String,
            date: Date,
            rating: Number,
        }],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended'],
        default: 'active',
    },
}, { timestamps: true});

const User = mongoose.model('User', userSchema);

export default User;