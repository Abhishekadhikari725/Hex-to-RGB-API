const request = require('supertest');
const app = require('./server');

describe('Integration Tests - REST API Endpoints', () => {
  
  describe('GET /', () => {
    test('returns API information', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('GET /api/convert/:hex', () => {
    test('successfully converts valid hex color with #', async () => {
      const response = await request(app).get('/api/convert/%23FF5733');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#FF5733',
        rgb: { r: 255, g: 87, b: 51 }
      });
    });

    test('successfully converts valid hex color without #', async () => {
      const response = await request(app).get('/api/convert/FF5733');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#FF5733',
        rgb: { r: 255, g: 87, b: 51 }
      });
    });

    test('successfully converts 3-digit hex shorthand', async () => {
      const response = await request(app).get('/api/convert/F53');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#F53',
        rgb: { r: 255, g: 85, b: 51 }
      });
    });

    test('successfully converts black color', async () => {
      const response = await request(app).get('/api/convert/000000');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#000000',
        rgb: { r: 0, g: 0, b: 0 }
      });
    });

    test('successfully converts white color', async () => {
      const response = await request(app).get('/api/convert/FFFFFF');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#FFFFFF',
        rgb: { r: 255, g: 255, b: 255 }
      });
    });

    test('returns 400 for invalid hex color', async () => {
      const response = await request(app).get('/api/convert/GGGGGG');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Invalid hex color code');
    });

    test('returns 400 for wrong length hex', async () => {
      const response = await request(app).get('/api/convert/FF');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('POST /api/convert', () => {
    test('successfully converts valid hex color from body', async () => {
      const response = await request(app)
        .post('/api/convert')
        .send({ hex: '#FF5733' })
        .set('Content-Type', 'application/json');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#FF5733',
        rgb: { r: 255, g: 87, b: 51 }
      });
    });

    test('successfully converts hex without # from body', async () => {
      const response = await request(app)
        .post('/api/convert')
        .send({ hex: 'FF5733' })
        .set('Content-Type', 'application/json');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        hex: '#FF5733',
        rgb: { r: 255, g: 87, b: 51 }
      });
    });

    test('returns 400 when hex is missing in body', async () => {
      const response = await request(app)
        .post('/api/convert')
        .send({})
        .set('Content-Type', 'application/json');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Missing hex parameter');
    });

    test('returns 400 for invalid hex in body', async () => {
      const response = await request(app)
        .post('/api/convert')
        .send({ hex: 'ZZZZZZ' })
        .set('Content-Type', 'application/json');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Invalid hex color code');
    });
  });

  describe('404 Handler', () => {
    test('returns 404 for non-existent route', async () => {
      const response = await request(app).get('/api/nonexistent');
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Not found');
    });
  });
});