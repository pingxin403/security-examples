# Secure File Upload (MIME + Magic Number + Safe Filename)


Status: runnable-mock
Owner: pingxin403
Last Verified: 2026-04-08

## Objective
Validate upload type and content, avoid dangerous filenames.

## Threat Model
- Script upload disguised as image
- Path traversal via filename

## Run
```bash
node demo.js
```

## Expected Output
- Valid PNG accepted
- Fake PNG rejected
- Filename rewritten to safe random name

## Extension Tasks
- Integrate with S3 object storage
- Add antivirus scan hook