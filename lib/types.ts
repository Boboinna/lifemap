// Target data model for the backend phase (not yet imported by the UI engine).
export type Memory = { id: string; ownerId: string; title: string; text: string; date: string; place?: string; imageKey?: string; boardIds: string[] };
export type Board = { id: string; ownerId: string; name: string; template: string; cover: string; members: { userId: string; role: "owner" | "contributor" | "viewer" }[] };
export type Friendship = { userId: string; friendId: string; ring: 0 | 1 | 2 | 3; status: "pending" | "accepted" };
export type InviteCode = { code: string; boardId: string; createdBy: string; expiresAt: string; usedBy?: string };
export type Postcard = { id: string; fromId: string; toId?: string; front: string; message: string; imageKey?: string; font: string; stamp: number; status: "draft" | "saved" | "sent" };
export type Notification = { id: string; userId: string; kind: string; text: string; unread: boolean; createdAt: string };
