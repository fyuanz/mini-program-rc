const fs = require('fs');
const path = require('path');
const webpack = require('webpack');

const devtool = process.env.NODE_ENV === 'production' ? false : 'inline-source-map';

function licenseBanner() {
  const source = fs.readFileSync(path.resolve(__dirname, 'src/geom/matrix2d.ts'), 'utf8');
  return source.slice(0, source.indexOf('*/') + 2);
}

module.exports = (env = {}) => {
  const min = Boolean(env.min);
  return {
    entry: './src/index.ts',
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/
        }
      ]
    },
    resolve: {
      extensions: ['.ts', 'tsx', '.js']
    },
    devtool: min ? false : devtool,
    mode: min ? 'production' : 'development',
    devServer: {
      static: './dist'
    },
    plugins: min ? [new webpack.BannerPlugin({ banner: licenseBanner(), raw: true, entryOnly: true })] : [],
    optimization: min
      ? {
          minimizeOptions: {
            javascript: {
              compress: { passes: 2 },
              format: { comments: /Copyright \(c\) 2010 gskinner\.com, inc\./ }
            }
          }
        }
      : undefined,
    output: {
      library: 'miniProgramRC',
      libraryTarget: 'umd',
      filename: min ? 'main.min.js' : '[name].js',
      path: path.resolve(__dirname, min || devtool === false ? 'dist' : 'weapp/lib'),
      umdNamedDefine: true,
      globalObject: 'this',
      clean: min ? false : Boolean(devtool)
    }
  };
};
