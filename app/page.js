import ConfettiBurst from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

// Serves the page from cache and refreshes it in the background at most once
// per minute, so visitors never wait for the TabNews API.
export const revalidate = 60;

const FETCH_TIMEOUT_MS = 3000;

// Fetches the TabNews post count, or null if the API fails or is too slow.
// The API returns the total in a pagination header, so one item is enough.
async function fetchPostCount() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) },
    );
    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const postCount = await fetchPostCount();

  return (
    <main className="page">
      <ConfettiBurst />

      <section className="hero">
        <h1 className="title">Coming soon...</h1>
        <p className="tagline">
          Right now, we&apos;re building the place on the internet where tech
          people consume content of real value.
        </p>
      </section>

      <footer className="footer">
        {postCount !== null ? (
          <p>
            Meanwhile,{" "}
            <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
              TabNews
            </a>{" "}
            already has{" "}
            <strong className="count">
              {postCount.toLocaleString("en-US")}
            </strong>{" "}
            posts.
          </p>
        ) : (
          <p>
            Meanwhile, check out{" "}
            <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
              TabNews
            </a>
            .
          </p>
        )}
      </footer>
    </main>
  );
}
