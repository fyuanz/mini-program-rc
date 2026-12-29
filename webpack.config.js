const path = require('path');

const devtool = process.env.NODE_ENV === 'production' ? false : 'inline-source-map';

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
