export type Post = { id: number; author: string };

// Hybrid fan-out: push posts from ordinary accounts, pull posts from very large ones.
export function createFeed(celebrityThreshold: number) {
  const followers = new Map<string, Set<string>>();
  const following = new Map<string, Set<string>>();
  const timelines = new Map<string, Post[]>();
  const authored = new Map<string, Post[]>();
  let nextId = 1;

  const add = <K, V>(map: Map<K, Set<V>>, key: K, value: V) =>
    map.set(key, (map.get(key) ?? new Set<V>()).add(value));
  const isCelebrity = (author: string) => (followers.get(author)?.size ?? 0) >= celebrityThreshold;

  return {
    follow(user: string, author: string): void {
      add(followers, author, user);
      add(following, user, author);
    },
    publish(author: string): Post {
      const post = { id: nextId++, author };
      authored.set(author, [...(authored.get(author) ?? []), post]);
      if (!isCelebrity(author)) {
        for (const user of followers.get(author) ?? []) {
          timelines.set(user, [...(timelines.get(user) ?? []), post]);
        }
      }
      return post;
    },
    read(user: string, limit = 20, before = Infinity): Post[] {
      const pulled = [...(following.get(user) ?? [])]
        .filter(isCelebrity)
        .flatMap((author) => authored.get(author) ?? []);
      // A map removes duplicates when an account has just crossed the threshold.
      const byId = new Map([...(timelines.get(user) ?? []), ...pulled].map((p) => [p.id, p]));
      return [...byId.values()]
        .filter((post) => post.id < before)
        .sort((a, b) => b.id - a.id)
        .slice(0, limit);
    },
  };
}
