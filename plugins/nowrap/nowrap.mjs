// Keeps inline content on one line, e.g. {nowrap}`($x^2$)`.
// See https://github.com/jupyter-book/myst-theme/issues/1016
const nowrapRole = {
  name: 'nowrap',
  doc: 'Prevent line breaks inside the content, e.g. punctuation next to inline math.',
  body: { type: 'myst' },
  run(data) {
    return [{ type: 'span', style: { whiteSpace: 'nowrap' }, children: data.body ?? [] }];
  },
};

export default {
  name: 'No-wrap role',
  roles: [nowrapRole],
};
