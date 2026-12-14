import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(item => item.id === id);

  return (
    <article className="detail">
      <Link to="/#projects">← All projects</Link>
      <h1>{project?.name ?? 'Project not found'}</h1>
      {project && (
        <>
          <p>{project.description ?? 'Project details coming soon.'}</p>
          {project.status && <p>{project.status}</p>}
          {project.links.repository && <a href={project.links.repository}>View repository ↗</a>}
        </>
      )}
    </article>
  );
}
