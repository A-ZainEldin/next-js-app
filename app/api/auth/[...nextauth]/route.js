import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // simple login check
        if (credentials.username === "admin" && credentials.password === "123") {
          return {id: 1, name: "Ahmed"}
        }
        return null
      }
    })
  ],
  session: { strategy: "jwt" }
})

export { handler as GET, handler as POST }
