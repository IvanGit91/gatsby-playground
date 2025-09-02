const path = require('path')

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: {
        Components: path.resolve(__dirname, 'src/Components'),
        Utils: path.resolve(__dirname, 'src/utils'),
        Icons: path.resolve(__dirname, 'src/icons'),
        Images: path.resolve(__dirname, 'src/images'),
      }
    }
  })
}

exports.onCreatePage = ({ page, actions }) => {
  const { createPage } = actions
  if (page.path === `/`) {
    page.matchPath = `/*`
    createPage(page)
  }
}
