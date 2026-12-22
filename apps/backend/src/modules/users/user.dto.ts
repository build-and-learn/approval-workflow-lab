export interface UserDTO {
  id: string;
  auth0Id: string;
  email: string | null;
  displayName: string | null;
  role: "REQUESTER" | "APPROVER" | "ADMIN";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}