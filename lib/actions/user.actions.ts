import connectDB from "@/lib/mongodb";
import { User, IUser } from "@/database";

// Create a new user
export async function createUser(userData: {
    name: string;
    email: string;
    password: string;
}): Promise<IUser> {
    try {
        await connectDB();

        const user = new User({
            name: userData.name.trim(),
            email: userData.email.toLowerCase().trim(),
            password: userData.password,
        });

        await user.save();
        return user;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
}

// Get user by email
export async function getUserByEmail(email: string): Promise<IUser | null> {
    try {
        await connectDB();
        
        const user = await User.findOne({ 
            email: email.toLowerCase().trim() 
        });
        
        return user;
    } catch (error) {
        console.error("Error getting user by email:", error);
        throw error;
    }
}

// Get user by ID
export async function getUserById(userId: string): Promise<IUser | null> {
    try {
        await connectDB();
        
        const user = await User.findById(userId);
        
        return user;
    } catch (error) {
        console.error("Error getting user by ID:", error);
        throw error;
    }
}

// Update user profile
export async function updateUser(
    userId: string, 
    updateData: Partial<Pick<IUser, 'name' | 'email'>>
): Promise<IUser | null> {
    try {
        await connectDB();
        
        const user = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true, runValidators: true }
        );
        
        return user;
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
}

// Verify user email
export async function verifyUserEmail(userId: string): Promise<IUser | null> {
    try {
        await connectDB();
        
        const user = await User.findByIdAndUpdate(
            userId,
            { 
                $set: { isEmailVerified: true },
                $unset: { emailVerificationToken: 1 }
            },
            { new: true }
        );
        
        return user;
    } catch (error) {
        console.error("Error verifying user email:", error);
        throw error;
    }
}