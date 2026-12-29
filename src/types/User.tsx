export default interface UserProps {
    user_id: number;
    username: string;
    email: string;
    profile_picture_link?: string | null;
    bio?: string;
}