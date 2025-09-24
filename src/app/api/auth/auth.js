import { getServerSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { checkUser } from "@/actions/db/check/checkUser";
import { addUser } from "@/actions/db/insert/addUser";

const authOptions = {
  // Configure one or more authentication providers
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
    error: "/auth/error", // Error code passed in query string as ?error=
    verifyRequest: "/auth/verify-request", // (used for check email message)
    newUser: "/auth/new-user", // New users will be directed here on first sign in (leave the property out if not of interest)
  },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    }),
    // EmailProvider({
    // 	server: {
    // 		host: process.env.EMAIL_SERVER_HOST,
    // 		port: process.env.EMAIL_SERVER_PORT,
    // 		auth: {
    // 			user: process.env.EMAIL_SERVER_USER,
    // 			pass: process.env.EMAIL_SERVER_PASSWORD,
    // 		},
    // 	},
    // 	from: process.env.EMAIL_FROM,
    // }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token, user }) {
      const isUser = await checkUser(session.user.email);

      if (!isUser) {
        const saveUser = await addUser(session.user);
        session.accessToken = token.accessToken;
        return { ...session, ...saveUser };
      } else {
        session.accessToken = token.accessToken;
        return { ...session, ...isUser };
      }
    },
  },
};

/**
 * Helper function to get the session on the server without having to import the authOptions object every single time
 * @returns The session object or null
 */
const getSession = () => getServerSession(authOptions);

export { authOptions, getSession };
