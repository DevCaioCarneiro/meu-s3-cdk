#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MeuS3CdkStack } from '../lib/meu-s3-cdk-stack';

const app = new cdk.App();
new MeuS3CdkStack(app, 'MeuS3CdkStack', {
  // region e account serão obtidos do perfil AWS configurado
});
