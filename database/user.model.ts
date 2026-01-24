import { Schema, model, models, Document } from "mongoose";
import bcrypt from "bcryptjs";

// TypeScript interface for User document
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    isEmailVerified: boolean;
    emailVerificationToken?: string;
    passwordResetToken?: string;
    passwordResetExpires?: Date;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [2, "Name must be at least 2 characters"],
            maxlength: [50, "Name cannot exceed 50 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            trim: true,
            lowercase: true,
            validate: {
                validator: function (email: string) {
                    // RFC 5322 compliant email validation regex
                    const emailRegex =
                        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
                    return emailRegex.test(email);
                },
                message: "Please provide a valid email address",
            },
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must be at least 8 characters"],
            validate: {
                validator: function (password: string) {
                    // Password must contain at least one uppercase, one lowercase, and one number
                    return /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);
                },
                message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
            },
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        emailVerificationToken: {
            type: String,
            select: false, // Don't include in queries by default
        },
        passwordResetToken: {
            type: String,
            select: false, // Don't include in queries by default
        },
        passwordResetExpires: {
            type: Date,
            select: false, // Don't include in queries by default
        },
    },
    {
        timestamps: true, // Auto-generate createdAt and updatedAt
    }
);

// Pre-save hook to hash password
UserSchema.pre("save", async function (next) {
    const user = this as IUser;

    // Only hash the password if it has been modified (or is new)
    if (!user.isModified("password")) return next();

    try {
        // Hash password with cost of 12
        const salt = await bcrypt.genSalt(12);
        user.password = await bcrypt.hash(user.password, salt);
        next();
    } catch (error) {
        next(error as Error);
    }
});

// Instance method to compare password
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    const user = this as IUser;
    return bcrypt.compare(candidatePassword, user.password);
};

// Create indexes for better performance
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ emailVerificationToken: 1 });
UserSchema.index({ passwordResetToken: 1 });

const User = models.User || model<IUser>("User", UserSchema);

export default User;