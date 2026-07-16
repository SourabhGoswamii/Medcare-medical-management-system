import NextAuth, { type NextAuthConfig } from "next-auth";
import type { User as NextAuthUser } from "next-auth";
import { JWT } from "next-auth/jwt";
import type { Document } from "mongoose";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbconnect";
import UserModel from "@/models/user.model";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

interface UserDocument extends Document {
  _id: string;
  email: string;
  uid: string;
  role: string;
  name?: string;
  image?: string;
  password: string;
}

interface ExtendedUser extends NextAuthUser {
  id: string;
  _id: string;
  role: string;
  uid: string;
}

interface ExtendedToken extends JWT {
  _id?: string;
  role?: string;
  uid?: string;
  provider?: string;
}

export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any): Promise<any> {
        await dbConnect();
        try {
          const user = await UserModel.findOne({
            $or: [
              { email: credentials.identifier },
              { uid: credentials.identifier },
            ],
          });
          if (!user) {
            throw new Error("No user found with this email");
          }
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );
          if (isPasswordCorrect) {
            return user;
          } else {
            throw new Error("Incorrect password");
          }
        } catch (err: any) {
          throw new Error(err);
        }
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Allows relative URLs
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) {
        return url;
      }
      return baseUrl;
    },

    async signIn({ user, account }): Promise<boolean> {
      await dbConnect();
      try {
        if (account?.provider === "google" || account?.provider === "github") {
          let dbUser = await UserModel.findOne({ email: user.email });

          if (!dbUser) {
            dbUser = await UserModel.create({
              email: user.email,
              name: user.name,
              role: "user",
              image: user.image,
              password: bcrypt.hashSync(Math.random().toString(36).slice(-8), 10),
            });
          }

          // Update user object with database fields
          const dbUserDoc = dbUser as UserDocument;
          user.id = dbUserDoc._id.toString();
          (user as ExtendedUser)._id = dbUserDoc._id.toString();
          (user as ExtendedUser).role = dbUserDoc.role;
          (user as ExtendedUser).uid = dbUserDoc.uid;
          return true;
        }
        return true;
      } catch (error) {
        console.error("Error in signIn callback:", error);
        return false;
      }
    },
    async jwt({ token, user, account }): Promise<ExtendedToken> {
      if (user) {
        token._id = user._id?.toString() || user.id;
        token.role = user.role;
        token.uid = user.uid || undefined;
        token.provider = account?.provider;
      }
      return token as ExtendedToken;
    },
    async session({ session, token }): Promise<any> {
      const extendedToken = token as ExtendedToken;
      if (extendedToken) {
        session.user._id = extendedToken._id;
        session.user.role = extendedToken.role;
        session.user.uid = extendedToken.uid;
        session.user.provider = extendedToken.provider;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/signin",
  },
  trustHost: true,
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
