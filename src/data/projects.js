export const projects = [
  {
    n: '01',
    id: 'movie-recommendation-system',
    kind: 'Machine Learning',
    title: 'Movie Recommendation System',
    description:
      "A content-based engine that suggests films from a movie's own attributes, so it gives good results with no prior user history at all. Movie metadata is vectorized with TF-IDF and candidates ranked by cosine similarity; the TMDB API fills in posters and details at request time. Shipped as a Flask web app with search and ranked results - not left as a notebook.",
    stack: ['Python', 'Flask', 'scikit-learn', 'TMDB API'],
    repo: 'https://github.com/RishikaSadhukhan/Movie-Recommender-System',
  },
  {
    n: '02',
    id: 'smart-article-organizer',
    kind: 'Full-Stack',
    title: 'Smart Article Organizer',
    description:
      'A single place to save, categorize and search research articles, instead of losing them across bookmarks and folders. Six normalized MySQL tables with foreign keys and joins serve per-user views without duplicating data; sessions use JWT in HTTP-only cookies so tokens are not readable by client-side scripts. Uploads are size and type validated, lists are paginated server-side, and the dashboard runs on GROUP BY aggregations over indexed columns.',
    stack: ['Node.js', 'Express.js', 'MySQL', 'JWT'],
    repo: 'https://github.com/RishikaSadhukhan/smart-article-organizer',
  },
  {
    n: '03',
    id: 'video-based-face-recognition',
    kind: 'Computer Vision',
    title: 'Video-Based Face Recognition System',
    description:
      'Finds known people in an uploaded video, replacing frame-by-frame review by hand. OpenCV pulls the frames, dlib detects faces and generates 128-dimensional encodings, and a NumPy layer matches them against a stored set of reference images by vector distance. The tolerance is configurable, so the trade-off between false matches and missed detections can be tuned per video, and visually similar consecutive frames are skipped to cut redundant work.',
    stack: ['Python', 'OpenCV', 'dlib', 'NumPy'],
    repo: 'https://github.com/RishikaSadhukhan/video-face-recognition',
  },
];
