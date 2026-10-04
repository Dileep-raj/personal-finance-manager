import { IUser } from "@/lib/mongodb/models/user.model";

export type UserDetails = Pick<IUser, "firstname" | "lastname" | "username">
