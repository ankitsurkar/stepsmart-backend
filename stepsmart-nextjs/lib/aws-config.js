// This file is safe to commit — it contains no secrets.
// Cognito uses PKCE (public client mode); there is no client secret.
const awsConfig = {
  Auth: {
    Cognito: {
      region: 'eu-north-1',
      userPoolId: 'eu-north-1_jnwEn55p2',
      userPoolClientId: '4hjlo8ssb3p17dr4bnk19cmgqk',
      loginWith: {
        oauth: {
          domain: 'auth.stepsmart.net',
          scopes: ['openid', 'email', 'profile'],
          redirectSignIn: [
            'http://localhost:3000/dashboard',
            'https://www.stepsmart.net/dashboard'
          ],
          redirectSignOut: [
            'http://localhost:3000/login',
            'https://www.stepsmart.net/login'
          ],
          responseType: 'code'
        }
      }
    },
  },
};

export default awsConfig;
