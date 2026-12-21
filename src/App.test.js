import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { contact, craft, projects } from './data';

test('shows the name, the offer and a way to get in touch', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/xeka\s*creative/i);
  expect(screen.getByText(/open for commissions/i)).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /get in touch/i }).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: contact.email })).toHaveAttribute('href', `mailto:${contact.email}`);
});

test('every edit has a poster that can be played', () => {
  render(<App />);
  projects.forEach((project) => {
    expect(screen.getAllByRole('button', { name: `Play ${project.title}` }).length).toBeGreaterThan(0);
  });
});

test('playing the latest local video edit renders the video player', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /play latest edit/i }));
  const video = document.querySelector('dialog.player video');
  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute('src', '/videos/dont-be-dumb.mp4');
  expect(video).toHaveAttribute('poster', '/videos/dont-be-dumb.jpg');
});

test('every technique plays the edit that shows it', () => {
  render(<App />);
  craft.flatMap((group) => group.items).forEach(([name, index]) => {
    const project = projects[index];
    expect(project.software).toContain('After Effects');
    fireEvent.click(screen.getByRole('button', { name: `${name}, play ${project.short}` }));
    expect(document.querySelector('dialog.player strong')).toHaveTextContent(project.title);
    // jsdom has no showModal, so the dialog counts as hidden there
    fireEvent.click(screen.getByRole('button', { name: /close player/i, hidden: true }));
  });
});
