import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';

export class MeuS3CdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // -----------------------------
    // 1) Bucket seguro (privado)
    // -----------------------------
    const bucketSeguro = new s3.Bucket(this, 'MeuBucketSeguro', {
      versioned: true, // mantém histórico dos arquivos
      removalPolicy: cdk.RemovalPolicy.RETAIN, // não deleta ao destruir stack
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL, // bloqueia acesso público
      encryption: s3.BucketEncryption.S3_MANAGED, // criptografia gerenciada pela AWS
    });

    // -----------------------------
    // 2) Bucket público (site estático)
    // -----------------------------
    // OBS: publicReadAccess já habilita permissões públicas corretas
    const bucketPublico = new s3.Bucket(this, 'MeuBucketPublico', {
      websiteIndexDocument: 'index.html', // ativa site estático
      publicReadAccess: true,             // permite leitura pública
      removalPolicy: cdk.RemovalPolicy.DESTROY, // destrói bucket ao apagar stack
      autoDeleteObjects: true,                  // apaga objetos ao destruir (dev)
    });

    // -----------------------------
    // Outputs
    // -----------------------------
    new cdk.CfnOutput(this, 'BucketPublicoURL', {
      value: bucketPublico.bucketWebsiteUrl,
      description: 'URL do bucket público (site estático)',
    });

    new cdk.CfnOutput(this, 'BucketSeguroName', {
      value: bucketSeguro.bucketName,
      description: 'Nome do bucket seguro (bloqueia público)',
    });
  }
}
