import { User } from "@/types/User";

export default function UserList({ users, hasMore, loading, loaderRef }: { users: User[], hasMore: boolean, loading: boolean, loaderRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className="w-full h-full overflow-auto rounded-xl border border-gray-300 shadow-sm bg-white">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase border-b">
              ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase border-b">
              Username
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, idx) => (
            <tr
              key={user.id}
              className={`text-sm
                ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                hover:bg-blue-50`}
            >
              <td className="px-4 py-2 text-gray-700">{user.id}</td>
              <td className="px-4 py-2 text-gray-800 font-medium">
                {user.username}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(hasMore) ? (
         <div
            ref={loaderRef}
            className="py-4 text-center text-gray-500"
         >
            {loading ? "Loading..." : "Scroll to load more"}
         </div>
      ):(
         <p className="w-full text-center">No more users</p>
      )}

      {users.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No users found
        </div>
      )}
    </div>
  );
}
