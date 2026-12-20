import fs from 'fs';
import Ajv from 'ajv';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import schemaBuilder from '../index.js';

const _workspace = 'workspace';

afterAll(async () => {
  await fs.promises.rm(_workspace, { force: true, recursive: true });
});

beforeEach(async () => {
  await fs.promises.rm(_workspace, { force: true, recursive: true });
  await fs.promises.mkdir(_workspace, { recursive: true });
});

function writeSourceData(data) {
  for (let key in data) {
    let path = '';
    let pathComponents = key.split('/');
    pathComponents.pop();
    while (pathComponents.length) {
      path += '/' + pathComponents.shift();
      if (!fs.existsSync(_workspace + path)) {
        fs.mkdirSync(_workspace + path);
      }
    }
    fs.writeFileSync(_workspace + '/' + key, JSON.stringify(data[key], null, 4));
  }
}


describe('schema-builder', () => {
  it('accesses modules without error', () => {
    expect(schemaBuilder && schemaBuilder.buildDist).not.toBeUndefined();
    expect(schemaBuilder && schemaBuilder.buildDev).not.toBeUndefined();
  });

  it('limits option restrictions to combo fields with valid location sets', () => {
    const schema = JSON.parse(fs.readFileSync('schemas/field.json', 'utf8'));
    const validate = new Ajv({ strict: false }).compile(schema);
    const field = {
      key: 'surface', label: 'Surface', type: 'combo',
      options: ['sand'],
      optionsLocationSet: { sand: { include: ['TH'] } }
    };
    expect(validate(field)).toBe(true);
    expect(validate({ ...field, type: 'text' })).toBe(false);
    expect(validate({ ...field, optionsLocationSet: {} })).toBe(false);
    expect(validate({ ...field, optionsLocationSet: { sand: { include: [] } } })).toBe(false);
    expect(validate({ ...field, optionsLocationSet: { sand: { typo: ['TH'] } } })).toBe(false);
  });

  it('preserves location sets for explicit and translated options', async () => {
    const field = { key: 'surface', label: 'Surface', type: 'combo' };
    writeSourceData({
      'data/fields/explicit.json': {
        ...field,
        options: ['sand', 'clay'],
        optionsLocationSet: { clay: { include: ['TH'] } }
      },
      'data/fields/translated.json': {
        ...field,
        strings: { options: { sand: 'Sand', clay: 'Clay' } },
        optionsLocationSet: { sand: { exclude: ['TH'] } }
      }
    });
    let result;
    await schemaBuilder.buildDev({
      inDirectory: _workspace + '/data',
      interimDirectory: _workspace + '/interim',
      processFields: fields => { result = fields; }
    });
    expect(result.explicit.optionsLocationSet).toEqual({ clay: { include: ['TH'] } });
    expect(result.translated.optionsLocationSet).toEqual({ sand: { include: ['Planet'], exclude: ['TH'] } });
  });

  it('rejects location sets for unknown options', async () => {
    writeSourceData({
      'data/fields/surface.json': {
        key: 'surface', label: 'Surface', type: 'combo',
        options: ['sand'],
        optionsLocationSet: { clay: { include: ['TH'] } }
      }
    });
    await expect(schemaBuilder.buildDev({
      inDirectory: _workspace + '/data',
      interimDirectory: _workspace + '/interim'
    })).rejects.toThrow('Field "surface": optionsLocationSet references unknown option "clay"');
  });

  it('rejects an invalid location on a known option', async () => {
    writeSourceData({
      'data/fields/surface.json': {
        key: 'surface', label: 'Surface', type: 'combo',
        options: ['sand'],
        optionsLocationSet: { sand: { include: ['invalid-region'] } }
      }
    });
    await expect(schemaBuilder.buildDev({
      inDirectory: _workspace + '/data',
      interimDirectory: _workspace + '/interim'
    })).rejects.toThrow('Invalid location: "invalid-region"');
  });

  it('runs buildDev', () => {
    writeSourceData({
      'data/presets/natural.json': {
        tags: {
          natural: '*'
        },
        geometry: ['point', 'vertex', 'line', 'area', 'relation'],
        name: 'Natural Feature'
      }
    });
    schemaBuilder.buildDev({
      inDirectory: _workspace + '/data',
      interimDirectory: _workspace + '/interim'
    });
    expect(fs.existsSync(_workspace + '/interim/source_strings.yaml')).toBe(true);
    expect(fs.existsSync(_workspace + '/dist')).toBe(false);
  });

  it('runs buildDist', async () => {
    writeSourceData({
      'data/preset_categories/water.json': {
        icon: 'temaki-water',
        name: 'Water Features',
        members: [
          'natural/water',
          'natural/water/pond'
        ]
      },
      'data/fields/natural.json': {
        key: 'natural',
        type: 'typeCombo',
        label: 'Natural Type',
        placeholder: 'water, tree, wood…'
      },
      'data/fields/description.json': {
        key: 'description',
        type: 'textarea',
        label: 'Description',
        universal: true
      },
      'data/fields/water_quality.json': {
        key: 'water_quality',
        type: 'combo',
        label: 'Water Quality',
        optionsLocationSet: { excellent: { include: ['TH'] } },
        strings: {
          options: {
            terrible: 'Terrible',
            bad: 'Bad',
            okay: 'Okay',
            good: 'Good',
            excellent: 'Excellent',
            'super fantastic': 'Super Fantastic'
          }
        },
        terms: [
          'water health'
        ]
      },
      'data/fields/water_quality_multi.json': {
        key: 'water_quality',
        type: 'semiCombo',
        label: '{water_quality}',
        stringsCrossReference: '{water_quality}'
      },
      'data/fields/swimming.json': {
        key: 'swimming',
        type: 'combo',
        label: 'Swimming',
        strings: {
          options: {
            yes: 'Yes',
            no: 'No',
            seasonal: 'Seasonal'
          }
        },
        autoSuggestions: false
      },
      'data/fields/salt.json': {
        key: 'salt',
        type: 'combo',
        label: 'Salt',
        strings: {
          options: {
            yes: {
              title: 'Yes',
              description: 'Notable salinity'
            },
            no: {
              title: 'No',
              description: 'No notable salinity'
            }
          }
        },
        terms: [
          'nitrates', 'saline', 'salinity'
        ]
      },
      'data/fields/color_water.json': {
        key: 'color',
        type: 'colour',
        label: 'Colors',
        options: [
          'azure',
          'teal',
          'sky',
          'aquamarine',
          'pearl',
          'turquoise',
          'mud'
        ],
        autoSuggestions: false
      },
      'data/presets/_natural.json': {
        fields: [
          'natural'
        ],
        tags: {
          natural: '*'
        },
        geometry: ['point', 'vertex', 'line', 'area', 'relation'],
        searchable: false,
        name: 'Natural Feature'
      },
      'data/presets/natural/water.json': {
        fields: [
          'water_quality',
          'color_water'
        ],
        moreFields: [
          'salt',
          'swimming'
        ],
        tags: {
          natural: 'water'
        },
        geometry: ['point', 'area'],
        terms: ['lake', 'pond', 'pool', 'reservoir', 'water', 'water body'],
        name: 'Water',
        aliases: [
          'Water',
          'Water Body'
        ]
      },
      'data/presets/natural/water/pond.json': {
        tags: {
          natural: 'water',
          water: 'pond'
        },
        geometry: ['point', 'area'],
        terms: ['frogs', 'guppies', 'puddle', 'vernal pool'],
        name: 'Pond',
        aliases: ['Vernal Pool', 'Puddle']
      },
      'data/presets/natural/water/lake.json': {
        fields: [
          'water_quality_multi',
          'color_water'
        ],
        tags: {
          natural: 'water',
          water: 'lake'
        },
        geometry: ['point', 'area'],
        name: 'Lake'
      }
    });
    await schemaBuilder.buildDist({
      inDirectory: _workspace + '/data',
      interimDirectory: _workspace + '/interim',
      outDirectory: _workspace + '/dist',
      taginfoProjectInfo: {
        name: 'IntrepiD',
        description: 'iD editor, but adventurous.',
        project_url: 'https://example.com/IntrepiD',
        contact_name: 'J. Maintainer',
        contact_email: 'maintainer@example.com'
      },
      listReusedIcons: true
    });
    expect(fs.existsSync(_workspace + '/interim/source_strings.yaml')).toBe(true);
    for (const file of ['fields.json', 'fields.min.json']) {
      const fields = JSON.parse(fs.readFileSync(_workspace + '/dist/' + file, 'utf8'));
      expect(fields.water_quality.optionsLocationSet).toEqual({ excellent: { include: ['TH'] } });
      expect(fields.water_quality.options).toContain('good');
      expect(fields.description).not.toHaveProperty('optionsLocationSet');
    }
  });
});
