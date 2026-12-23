import { Auth0Provider, useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import './admin.css';

const api = import.meta.env.VITE_CMS_API_URL;

const modules = [
  { name: 'Team & Leadership', path: 'team' },
  { name: 'Blog Posts', path: 'blog/posts' },
  { name: 'Website Pages', path: 'pages' },
  { name: 'Departments', path: 'departments' },
  { name: 'Designations', path: 'designations' },
  { name: 'Blog Categories', path: 'blog/categories' },
  { name: 'Blog Tags', path: 'blog/tags' },
];

function Studio() {
  const {
    isLoading,
    isAuthenticated,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
    error: authError,
  } = useAuth0();

  const [admin, setAdmin] = useState<any>(null);
  const [selected, setSelected] = useState('');
  const [records, setRecords] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load(path: string) {
    const token = await getAccessTokenSilently();

    const response = await fetch(`${api}/admin/${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  useEffect(() => {
    if (isAuthenticated) {
      load('me')
        .then(setAdmin)
        .catch((err) => setError(err.message));
    }
  }, [isAuthenticated]);

  async function openModule(path: string) {
    setSelected(path);
    setRecords([]);
    setError('');
    setBusy(true);

    try {
      const data = await load(path);
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setBusy(false);
    }
  }

  if (isLoading) {
    return <div className="cms-login">Loading Content Studio...</div>;
  }

  if (!isAuthenticated || !admin) {
    return (
      <div className="cms-login">
        <div className="cms-login-card">
          <img src="/paisaro-logo-rounded.png" alt="Paisaro" />
          <h1>Paisaro Content Studio</h1>
          <p>Secure website administration</p>

          {(error || authError) && (
            <p className="cms-error">
              {error || authError?.message}
            </p>
          )}

          {!isAuthenticated ? (
            <button onClick={() => loginWithRedirect()}>
              Sign in securely
            </button>
          ) : (
            <>
              <p>Verifying administrator access...</p>
              <button onClick={() => logout({
                logoutParams: {
                  returnTo: window.location.origin + '/admin'
                }
              })}>
                Sign out
              </button>
            </>
          )}
          <a href="/">Return to Paisaro</a>
        </div>
      </div>
    );
  }

  return (
    <div className="cms-layout">
      <aside className="cms-sidebar">
        <img src="/paisaro-logo-rounded.png" alt="Paisaro" />
        <h2>Content Studio</h2>
        <button onClick={() => {
          setSelected('');
          setError('');
        }}>Overview</button>

        {modules.map((module) => (
          <button
            key={module.path}
            className={selected === module.path ? 'active' : ''}
            onClick={() => openModule(module.path)}
          >
            {module.name}
          </button>
        ))}

        <button onClick={() => logout({
          logoutParams: {
            returnTo: window.location.origin + '/admin'
          }
        })}>
          Sign out
        </button>
      </aside>

      <main className="cms-main">
        <header className="cms-header">
          <div>
            <h1>
              {modules.find(m => m.path === selected)?.name
                || 'Dashboard'}
            </h1>
            <p>Welcome, {admin.fullName}</p>
          </div>
          <span>{admin.roles?.join(', ')}</span>
        </header>

        {error && <p className="cms-error">{error}</p>}

        {!selected ? (
          <div className="cms-grid">
            {modules.map(module => (
              <button
                className="cms-card"
                key={module.path}
                onClick={() => openModule(module.path)}
              >
                <h3>{module.name}</h3>
                <p>View and manage content</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="cms-panel">
            {busy ? (
              <p>Loading records...</p>
            ) : (
              <>
                <p>{records.length} records</p>
                {records.length === 0 && <p>No records available.</p>}
                {records.map(record => (
                  <div className="cms-record" key={record.id}>
                    <strong>
                      {record.fullName || record.title || record.name}
                    </strong>
                    <span>
                      {record.status || record.slug || ''}
                    </span>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function AdminApp() {
  return (
    <Auth0Provider
      domain={import.meta.env.VITE_CMS_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_CMS_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin + '/admin/callback',
        audience: import.meta.env.VITE_CMS_AUTH0_AUDIENCE,
        connection: 'paisaro-cms-admins',
      }}
      onRedirectCallback={() => {
        window.history.replaceState({}, '', '/admin');
      }}
    >
      <Studio />
    </Auth0Provider>
  );
}
