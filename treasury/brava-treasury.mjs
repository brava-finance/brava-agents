#!/usr/bin/env node
// brava-treasury 0.1.0. Generated from the Brava monorepo (packages/treasury) by pnpm generate; never edit by hand.
// sha256:e178b0e403a228e59e35f1c1c1d2accf26fbb9da59e8eefb0ee107b1ec5b4418
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// src/contracts/fields.ts
var filePath = external_exports.string().min(1).describe("A path to a file.");
var folderPath = external_exports.string().min(1).describe("A path to a folder.");
var RFC3339_ZONE = /(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
var isoTime = external_exports.string().datetime({ offset: true }).regex(RFC3339_ZONE, "The zone must be Z or +hh:mm / -hh:mm.").describe("An ISO 8601 time with a zone, such as 2026-12-15T11:00:00Z.");
var numberTextOrNull = external_exports.union([external_exports.number(), external_exports.string(), external_exports.null()]);
function inputContract(id, shape) {
  return external_exports.object({ schema: external_exports.literal(`${id}.input.v1`), ...shape }).strict().describe(`The input of the ${id} command (its flags).`);
}
function outputContract(id, shape) {
  return external_exports.object({ schema: external_exports.literal(`${id}.output.v1`), ok: external_exports.literal(true), ...shape }).strict().describe(`The answer of the ${id} command.`);
}

// src/contracts/decision.ts
var complyInput = inputContract("comply", { mandate: filePath, snapshot: filePath });
var complyOutput = outputContract("comply", {
  pass: external_exports.boolean(),
  rules: external_exports.array(
    external_exports.object({
      rule: external_exports.string(),
      result: external_exports.enum(["pass", "fail"]),
      actual: numberTextOrNull,
      limit: numberTextOrNull
    }).strict()
  )
});
var decideInput = inputContract("decide", {
  mandate: filePath,
  snapshot: filePath,
  now: isoTime
});
var decideOutput = outputContract("decide", {
  outcome: external_exports.enum(["HOLD", "REBALANCE", "INSUFFICIENT_DATA"]),
  reason: external_exports.string().regex(/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/).describe("A code in capitals with underscores, such as LIMIT_BREACH."),
  weights: external_exports.array(external_exports.object({ pool: external_exports.string(), pct: external_exports.number() }).strict()),
  gainPp: external_exports.number().nullable(),
  flip: external_exports.string().nullable(),
  missing: external_exports.array(external_exports.string())
});
var policyCheckInput = inputContract("policy-check", {
  mandate: filePath,
  snapshot: filePath,
  proposal: filePath
});
var policyCheckOutput = outputContract("policy-check", {
  pass: external_exports.boolean(),
  rules: external_exports.array(
    external_exports.object({
      rule: external_exports.string(),
      result: external_exports.enum(["pass", "fail", "unknown"]),
      actual: numberTextOrNull,
      limit: numberTextOrNull
    }).strict()
  )
});
var bravaId = (what) => external_exports.string().min(1).describe(`The ${what} id, from brava_account.`);
var toWeightsInput = inputContract("to-weights", {
  decision: filePath,
  account: filePath.describe(
    "A path to a file: the brava_account answer with include changes, saved as it came, read just before saving."
  ),
  workspace: bravaId("workspace"),
  strategy: bravaId("strategy")
});
var pinnedSlot = external_exports.object({
  kind: external_exports.literal("pinned"),
  poolSlug: external_exports.string().min(1),
  weight: external_exports.number().min(0).max(100)
}).strict();
var targetWritePayload = external_exports.object({
  workspaceId: external_exports.string().min(1),
  strategyId: external_exports.string().min(1),
  weights: external_exports.object({ slots: external_exports.array(pinnedSlot).min(1) }).strict(),
  movements: external_exports.array(external_exports.unknown()).max(0).describe("Always []: the Allocator saves weights only.")
}).strict().describe("The brava_target_write arguments, sent as they are.");
var toWeightsOutput = outputContract("to-weights", { payload: targetWritePayload });
var leafValue = external_exports.union([external_exports.number(), external_exports.string(), external_exports.boolean(), external_exports.null()]);
var verifyChangeInput = inputContract("verify-change", {
  decision: filePath,
  readBack: filePath.describe(
    "A path to a file: the brava_account answer with include changes, saved as it came, read just after saving."
  ),
  workspace: bravaId("workspace"),
  strategy: bravaId("strategy")
});
var verifyChangeOutput = outputContract("verify-change", {
  match: external_exports.boolean().describe("True exactly when differences is empty."),
  differences: external_exports.array(
    external_exports.object({
      path: external_exports.string().describe(
        "What differs: weights.<poolSlug>, weights.(unnamed pool), movements, withdrawalCancels or change (no change, or more than one)."
      ),
      expected: leafValue,
      actual: leafValue
    }).strict()
  )
}).refine((answer) => answer.match === (answer.differences.length === 0), {
  message: "match must be true exactly when differences is empty.",
  path: ["match"]
});

// src/contracts/doctor.ts
var doctorInput = inputContract("doctor", {
  in: folderPath.optional().describe("The workspace folder to look in; the current folder when absent.")
});
var doctorOutput = outputContract("doctor", {
  version: external_exports.string().describe("The version of brava-treasury."),
  node: external_exports.object({
    version: external_exports.string().describe("The version of the Node running the tool."),
    minimum: external_exports.string().describe("The oldest Node version the tool supports."),
    supported: external_exports.boolean().describe("Whether the running Node is new enough.")
  }).strict(),
  dir: external_exports.string().describe("The folder that was checked, as given."),
  files: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      present: external_exports.boolean(),
      from: external_exports.string().describe("The Brava call or command that makes this file.")
    }).strict()
  )
});

// src/contracts/errors.ts
var ERROR_CODES = [
  "MISSING_INPUT",
  "INVALID_INPUT",
  "UNKNOWN_COMMAND",
  "NOT_IMPLEMENTED",
  "INTERNAL_ERROR",
  // BRV-3080: another change waits for a signature on the strategy; the save would replace it.
  "CHANGE_WAITING"
];
var errorV1 = external_exports.object({
  schema: external_exports.literal("error.v1"),
  ok: external_exports.literal(false),
  code: external_exports.enum(ERROR_CODES),
  message: external_exports.string().min(1).describe("What went wrong, in plain words."),
  missing: external_exports.array(external_exports.string()).describe("The flags (or the command) that are missing or wrong; empty when none."),
  next: external_exports.string().min(1).describe("What to do next.")
}).strict().describe("The one shape of every failure.");
function makeError(code, details) {
  return {
    schema: "error.v1",
    ok: false,
    code,
    message: details.message,
    missing: details.missing ?? [],
    next: details.next
  };
}

// src/contracts/journal.ts
var journalAppendInput = inputContract("journal-append", {
  journal: filePath,
  event: filePath,
  now: isoTime
});
var journalAppendOutput = outputContract("journal-append", {
  entry: external_exports.object({ at: isoTime, type: external_exports.string(), summary: external_exports.string() }).strict(),
  written: filePath.describe("The journal file the entry was written to.")
});

// src/contracts/mandate.ts
var mandateCheckInput = inputContract("mandate-check", { mandate: filePath });
var mandateCheckOutput = outputContract("mandate-check", {
  valid: external_exports.boolean(),
  problems: external_exports.array(
    external_exports.object({ field: external_exports.string(), code: external_exports.string(), message: external_exports.string() }).strict()
  )
});
var mandateNextInput = inputContract("mandate-next", {
  state: filePath.describe("The interview state file.")
});
var mandateNextOutput = outputContract("mandate-next", {
  done: external_exports.boolean(),
  questions: external_exports.array(
    external_exports.object({ field: external_exports.string(), question: external_exports.string(), explanation: external_exports.string() }).strict()
  )
});
var mandateRenderInput = inputContract("mandate-render", { mandate: filePath });
var mandateRenderOutput = outputContract("mandate-render", { text: external_exports.string() });
var mandateSetInput = inputContract("mandate-set", {
  mandate: filePath,
  changes: filePath,
  now: isoTime,
  out: filePath.optional()
});
var mandateSetOutput = outputContract("mandate-set", {
  version: external_exports.number().int().min(1),
  status: external_exports.enum(["draft", "active", "superseded"]),
  hash: external_exports.string()
});

// src/contracts/report.ts
var specName = external_exports.string().min(1).describe("The name of a report spec.");
var reportCheckInput = inputContract("report-check", {
  draft: filePath,
  spec: specName,
  facts: filePath
});
var reportCheckOutput = outputContract("report-check", {
  pass: external_exports.boolean(),
  findings: external_exports.array(
    external_exports.object({ rule: external_exports.string(), severity: external_exports.enum(["error", "warning"]), message: external_exports.string() }).strict()
  )
});
var reportRenderInput = inputContract("report-render", {
  draft: filePath,
  spec: specName,
  facts: filePath,
  out: filePath.optional()
});
var reportRenderOutput = outputContract("report-render", {
  text: external_exports.string(),
  fallbacks: external_exports.array(external_exports.object({ section: external_exports.string(), reason: external_exports.string() }).strict())
});

// src/contracts/snapshot.ts
var snapshotInput = inputContract("snapshot", {
  in: folderPath.describe("The workspace folder holding the saved Brava answers."),
  out: filePath.optional()
});
var snapshotOutput = outputContract("snapshot", {
  portfolio: external_exports.object({
    totalUsd: external_exports.number(),
    holdings: external_exports.array(external_exports.object({ pool: external_exports.string(), usd: external_exports.number(), pct: external_exports.number() }).strict())
  }).strict(),
  pools: external_exports.array(
    external_exports.object({
      pool: external_exports.string(),
      chain: external_exports.string(),
      asset: external_exports.string(),
      protocol: external_exports.string(),
      apyPct: external_exports.number().optional(),
      tvlUsd: external_exports.number().optional()
    }).strict()
  ),
  notes: external_exports.array(external_exports.object({ pool: external_exports.string(), code: external_exports.string(), message: external_exports.string() }).strict())
});
var factsInput = inputContract("facts", {
  snapshot: filePath,
  out: filePath.optional()
});
var factsOutput = outputContract("facts", {
  facts: external_exports.array(
    external_exports.object({
      id: external_exports.string(),
      label: external_exports.string(),
      value: external_exports.union([external_exports.number(), external_exports.string()]),
      unit: external_exports.string().optional(),
      source: external_exports.string()
    }).strict()
  )
});

// src/contracts/team.ts
var teamStatusInput = inputContract("team-status", { team: filePath });
var teamStatusOutput = outputContract("team-status", {
  ready: external_exports.boolean(),
  bots: external_exports.array(
    external_exports.object({
      role: external_exports.enum(["lead", "yield-analyst", "policy-officer", "allocator", "diarist"]),
      installed: external_exports.boolean(),
      ready: external_exports.boolean()
    }).strict()
  )
});

// src/contracts/index.ts
var COMMANDS = [
  { id: "doctor", words: ["doctor"], input: doctorInput, output: doctorOutput },
  {
    id: "snapshot",
    words: ["snapshot"],
    input: snapshotInput,
    output: snapshotOutput
  },
  { id: "facts", words: ["facts"], input: factsInput, output: factsOutput },
  {
    id: "report-check",
    words: ["report", "check"],
    input: reportCheckInput,
    output: reportCheckOutput
  },
  {
    id: "report-render",
    words: ["report", "render"],
    input: reportRenderInput,
    output: reportRenderOutput
  },
  {
    id: "mandate-check",
    words: ["mandate", "check"],
    input: mandateCheckInput,
    output: mandateCheckOutput
  },
  {
    id: "mandate-next",
    words: ["mandate", "next"],
    input: mandateNextInput,
    output: mandateNextOutput
  },
  {
    id: "mandate-render",
    words: ["mandate", "render"],
    input: mandateRenderInput,
    output: mandateRenderOutput
  },
  {
    id: "mandate-set",
    words: ["mandate", "set"],
    input: mandateSetInput,
    output: mandateSetOutput
  },
  { id: "comply", words: ["comply"], input: complyInput, output: complyOutput },
  { id: "decide", words: ["decide"], input: decideInput, output: decideOutput },
  {
    id: "policy-check",
    words: ["policy-check"],
    input: policyCheckInput,
    output: policyCheckOutput
  },
  {
    id: "to-weights",
    words: ["to-weights"],
    input: toWeightsInput,
    output: toWeightsOutput
  },
  {
    id: "verify-change",
    words: ["verify-change"],
    input: verifyChangeInput,
    output: verifyChangeOutput
  },
  {
    id: "journal-append",
    words: ["journal", "append"],
    input: journalAppendInput,
    output: journalAppendOutput
  },
  {
    id: "team-status",
    words: ["team", "status"],
    input: teamStatusInput,
    output: teamStatusOutput
  }
];
var CONTRACTS = Object.fromEntries([
  ...COMMANDS.flatMap((command) => [
    [`${command.id}.input.v1`, command.input],
    [`${command.id}.output.v1`, command.output]
  ]),
  ["error.v1", errorV1]
]);

// src/adapters/files/change-reader.ts
var changeRow = external_exports.object({
  targetId: external_exports.string(),
  strategyId: external_exports.string().nullable(),
  state: external_exports.string(),
  updatedAt: external_exports.string(),
  updatedBy: external_exports.string(),
  // A pool missing from Brava's catalogue comes back with a null slug.
  weights: external_exports.array(external_exports.object({ poolSlug: external_exports.string().nullable(), weightPct: external_exports.number() })).nullable(),
  movements: external_exports.array(external_exports.unknown()),
  // Present only when the change cancels pending withdrawal requests.
  withdrawalCancels: external_exports.array(external_exports.unknown()).optional()
});
var accountEnvelope = external_exports.object({
  data: external_exports.object({ workspaces: external_exports.array(external_exports.unknown()) }),
  unavailable: external_exports.array(external_exports.object({ path: external_exports.string() }))
});
var workspaceRow = external_exports.object({ id: external_exports.string(), changes: external_exports.unknown().optional() });
var coversChanges = (path, index) => {
  const row = `data.workspaces[${index}]`;
  return path === row || path === `${row}.changes` || path.startsWith(`${row}.changes[`);
};
function fileChangeReader(json) {
  return {
    read: (path, workspaceId) => {
      const file = json.read(path);
      if (!file.ok) {
        return file;
      }
      const answer = accountEnvelope.safeParse(file.value);
      if (!answer.success) {
        return { ok: false, problem: "not_account_answer" };
      }
      const index = answer.data.data.workspaces.findIndex((w) => {
        const row2 = workspaceRow.safeParse(w);
        return row2.success && row2.data.id === workspaceId;
      });
      if (index === -1) {
        return { ok: false, problem: "workspace_not_found" };
      }
      const row = workspaceRow.parse(answer.data.data.workspaces[index]);
      if (!Array.isArray(row.changes)) {
        return { ok: false, problem: "changes_not_included" };
      }
      if (answer.data.unavailable.some((entry) => coversChanges(entry.path, index))) {
        return { ok: false, problem: "changes_incomplete" };
      }
      const rows = external_exports.array(changeRow).safeParse(row.changes);
      if (!rows.success) {
        return { ok: false, problem: "not_account_answer" };
      }
      const changes = rows.data.map((c) => ({
        targetId: c.targetId,
        strategyId: c.strategyId,
        state: c.state,
        updatedAt: c.updatedAt,
        updatedBy: c.updatedBy,
        weights: c.weights,
        movementCount: c.movements.length,
        withdrawalCancelCount: c.withdrawalCancels?.length ?? 0
      }));
      return { ok: true, changes };
    }
  };
}

// src/adapters/node/files.ts
import fs from "fs";
var diskFileProbe = {
  exists: (path) => fs.statSync(path, { throwIfNoEntry: false })?.isFile() ?? false
};
var diskFileReader = {
  readText: (path) => {
    try {
      return fs.statSync(path).isFile() ? fs.readFileSync(path, "utf8") : void 0;
    } catch {
      return void 0;
    }
  }
};

// src/adapters/node/journal-writer.ts
import fs2 from "fs";
var diskJournalWriter = {
  append: (path, text) => {
    try {
      fs2.appendFileSync(path, text);
      return true;
    } catch {
      return false;
    }
  }
};

// src/adapters/node/json-files.ts
import fs3 from "fs";
var diskJsonFiles = {
  read: (path) => {
    let text;
    try {
      text = fs3.readFileSync(path, "utf8");
    } catch (error) {
      const code = error.code;
      return { ok: false, problem: code === "ENOENT" ? "missing" : "unreadable" };
    }
    try {
      return { ok: true, value: JSON.parse(text) };
    } catch {
      return { ok: false, problem: "not_json" };
    }
  }
};

// src/version.ts
var VERSION = "0.1.0";

// src/adapters/node/runtime.ts
function nodeRuntime() {
  return { version: VERSION, nodeVersion: process.version };
}

// src/core/flags.ts
function flagOfField(field) {
  return `--${field.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}
function fieldOfFlagName(flagName) {
  return flagName.replace(/-([a-z0-9])/g, (_match, letter) => letter.toUpperCase());
}
function placeholderOfField(field) {
  if (field === "now") {
    return "<ISO time>";
  }
  if (field === "in") {
    return "<folder>";
  }
  if (field === "spec") {
    return "<name>";
  }
  if (field === "workspace" || field === "strategy") {
    return "<id>";
  }
  return "<file>";
}

// src/contracts/team-files.ts
var TEAM_ROLES = [
  "lead",
  "yield-analyst",
  "policy-officer",
  "allocator",
  "diarist"
];
var teamRole = external_exports.enum(TEAM_ROLES);
var JOURNAL_EVENT_TYPES = [
  "install",
  "policy-draft",
  "policy-saved",
  "policy-restored",
  "review-done",
  "proposal-checked",
  "change-saved",
  "change-signed",
  "routine-run",
  "breach-found",
  "note"
];
var teamFileV1 = external_exports.object({
  schema: external_exports.literal("team.v1"),
  tag: external_exports.string(),
  workspace: external_exports.object({ id: external_exports.string(), name: external_exports.string() }).strict(),
  strategy: external_exports.object({ id: external_exports.string(), name: external_exports.string() }).strict(),
  bots: external_exports.array(external_exports.object({ role: teamRole, name: external_exports.string(), reply: external_exports.string() }).strict()).describe(
    'One row per bot: its role, its name, its first reply as received ("" before it answers).'
  )
}).strict();
var journalEventV1 = external_exports.object({
  schema: external_exports.literal("journal-event.v1"),
  type: external_exports.enum(JOURNAL_EVENT_TYPES),
  summary: external_exports.string(),
  source: teamRole
}).strict();
var journalLineV1 = external_exports.object({
  schema: external_exports.literal("journal-line.v1"),
  at: external_exports.string(),
  type: external_exports.enum(JOURNAL_EVENT_TYPES),
  summary: external_exports.string(),
  source: teamRole
}).strict();
var teamDataV1 = external_exports.object({
  ruleCount: external_exports.number().int().min(1),
  rulesCheck: external_exports.string().regex(/^[0-9a-f]{8}$/),
  roles: external_exports.array(external_exports.object({ role: teamRole, name: external_exports.string().min(1) }).strict())
}).strict();

// src/core/journal.ts
var SUMMARY_MAX = 280;
function oneLineSummary(summary) {
  const trimmed = summary.trim();
  if (trimmed.length === 0 || trimmed.length > SUMMARY_MAX || /[\r\n]/.test(trimmed)) {
    return null;
  }
  return trimmed;
}
function journalLineText(at, event, summary) {
  const line = {
    schema: "journal-line.v1",
    at,
    type: event.type,
    summary,
    source: event.source
  };
  return `${JSON.stringify(line)}
`;
}

// src/use-cases/check-input.ts
function fieldsOf(contract) {
  if (!(contract instanceof ZodObject)) {
    return [];
  }
  const shape = contract.shape;
  return Object.entries(shape).filter(([field]) => field !== "schema");
}
function checkInput(label, contract, request) {
  const missingFields2 = fieldsOf(contract).filter(([field, type]) => !type.isOptional() && request[field] === void 0).map(([field]) => field);
  if (missingFields2.length > 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${label} is missing required flags.`,
        missing: missingFields2.map(flagOfField),
        next: `pass ${missingFields2.map((f) => `${flagOfField(f)} ${placeholderOfField(f)}`).join(" ")}`
      })
    };
  }
  const parsed = contract.safeParse(request);
  if (parsed.success) {
    return { ok: true, input: parsed.data };
  }
  const wrong = /* @__PURE__ */ new Set();
  for (const issue of parsed.error.issues) {
    if (issue.code === "unrecognized_keys") {
      issue.keys.forEach((key) => wrong.add(key));
    } else if (typeof issue.path[0] === "string") {
      wrong.add(issue.path[0]);
    }
  }
  const flags = [...wrong].map(flagOfField);
  return {
    ok: false,
    error: makeError("INVALID_INPUT", {
      message: `${label} got flags it cannot use: ${parsed.error.issues.map((i) => i.message).join("; ")}.`,
      missing: flags,
      next: `fix ${flags.join(" ") || "the flags"}; pass each as --flag <value>`
    })
  };
}
function checkOutput(label, contract, answer) {
  const parsed = contract.safeParse(answer);
  if (parsed.success) {
    return answer;
  }
  return makeError("INTERNAL_ERROR", {
    message: `${label} built an answer that breaks its own contract: ${parsed.error.issues.map((i) => i.message).join("; ")}.`,
    next: "report this to Brava with the command you ran"
  });
}

// src/use-cases/append-journal.ts
function runAppendJournal(request, deps) {
  const checked = checkInput("journal-append", journalAppendInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const { journal, event: eventPath, now } = checked.input;
  const read = deps.json.read(eventPath);
  if (!read.ok && read.problem === "missing") {
    return makeError("MISSING_INPUT", {
      message: `No event file at ${eventPath}.`,
      missing: ["--event"],
      next: "write the event as a journal-event.v1 file at that path, then run journal append again"
    });
  }
  if (!read.ok && read.problem === "unreadable") {
    return makeError("INVALID_INPUT", {
      message: `The event file at ${eventPath} exists but cannot be read.`,
      missing: ["--event"],
      next: "make the event file readable by this tool, then run journal append again"
    });
  }
  const parsed = read.ok ? journalEventV1.safeParse(read.value) : void 0;
  if (!parsed || !parsed.success) {
    return makeError("INVALID_INPUT", {
      message: `${eventPath} is not a journal-event.v1 file.`,
      missing: ["--event"],
      next: "write the event file again as the team protocol shows (schema, type, summary, source)"
    });
  }
  const summary = oneLineSummary(parsed.data.summary);
  if (summary === null) {
    return makeError("INVALID_INPUT", {
      message: `The summary must be one line of 1 to ${SUMMARY_MAX} characters.`,
      missing: ["--event"],
      next: "rewrite the summary as one short line"
    });
  }
  if (!deps.journal.append(journal, journalLineText(now, parsed.data, summary))) {
    return makeError("INVALID_INPUT", {
      message: `journal append could not write ${journal}.`,
      missing: ["--journal"],
      next: "pass --journal a path in a folder that exists"
    });
  }
  return checkOutput("journal-append", journalAppendOutput, {
    schema: "journal-append.output.v1",
    ok: true,
    entry: { at: now, type: parsed.data.type, summary },
    written: journal
  });
}

// src/core/saved-change.ts
var changesOnStrategy = (changes, strategyId) => changes.filter((change) => change.strategyId === strategyId);

// src/core/tolerance.ts
var TOLERANCE_PP = 0.01;
var EPSILON = 1e-9;
var withinTolerance = (a, b) => Math.abs(a - b) <= TOLERANCE_PP + EPSILON;

// src/core/payload.ts
function saveableWeights(decision) {
  const refuse = (message, next) => ({
    ok: false,
    error: makeError("INVALID_INPUT", { message, missing: ["--decision"], next })
  });
  if (decision.outcome !== "REBALANCE") {
    return refuse(
      `The decision is ${decision.outcome}; only a REBALANCE decision is saved.`,
      "stop; there is nothing to save"
    );
  }
  const pools = decision.weights.map((w) => w.pool);
  const repeated = pools.find((pool, i) => pools.indexOf(pool) !== i);
  if (repeated !== void 0) {
    return refuse(
      `The decision lists ${repeated} more than once.`,
      "run decide again; never edit the weights by hand"
    );
  }
  const outOfRange = decision.weights.find((w) => w.pct < 0 || w.pct > 100);
  if (outOfRange !== void 0) {
    return refuse(
      `The decision gives ${outOfRange.pool} ${outOfRange.pct}%; a weight is from 0 to 100.`,
      "run decide again; never edit the weights by hand"
    );
  }
  const sum = decision.weights.reduce((total, w) => total + w.pct, 0);
  if (decision.weights.length === 0 || Math.abs(sum - 100) > TOLERANCE_PP) {
    return refuse(
      `The decision's weights add up to ${Math.round(sum * 1e3) / 1e3}%, not 100.`,
      "run decide again; never edit the weights by hand"
    );
  }
  return { ok: true, weights: decision.weights };
}
function buildWritePayload(args) {
  const weights2 = saveableWeights(args.decision);
  if (!weights2.ok) {
    return weights2;
  }
  const waiting = changesOnStrategy(args.changes, args.strategyId)[0];
  if (waiting !== void 0) {
    return {
      ok: false,
      error: makeError("CHANGE_WAITING", {
        message: `A change is already waiting for a signature on this strategy (${waiting.state}, saved ${waiting.updatedAt} by ${waiting.updatedBy}); saving now would replace it.`,
        next: "stop; do not save. The Lead asks the client to sign or discard the waiting change; then read brava_account with include changes again and run to-weights again"
      })
    };
  }
  return {
    ok: true,
    payload: {
      workspaceId: args.workspaceId,
      strategyId: args.strategyId,
      weights: {
        slots: weights2.weights.map((w) => ({ kind: "pinned", poolSlug: w.pool, weight: w.pct }))
      },
      movements: []
    }
  };
}

// src/use-cases/save-inputs.ts
function readDecision(json, path) {
  const file = json.read(path);
  if (!file.ok && file.problem === "missing") {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `No decision file at ${path}.`,
        missing: ["--decision"],
        next: "run decide and save its answer to that file, then run this command again"
      })
    };
  }
  if (!file.ok && file.problem === "unreadable") {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `The decision file at ${path} exists but cannot be read.`,
        missing: ["--decision"],
        next: "pass a decision file this tool may read"
      })
    };
  }
  const parsed = file.ok ? decideOutput.safeParse(file.value) : null;
  if (parsed === null || !parsed.success) {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${path} is not a decide.output.v1 answer.`,
        missing: ["--decision"],
        next: "pass the decide answer exactly as the command printed it"
      })
    };
  }
  return { ok: true, decision: parsed.data };
}
function readChanges(reader, path, workspaceId, flag) {
  const read = reader.read(path, workspaceId);
  if (read.ok) {
    return read;
  }
  const fetchAgain = "call brava_account with include changes and workspaceIds [this workspace], save the whole answer as it came, then run this command again";
  switch (read.problem) {
    case "missing":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `No brava_account answer at ${path}.`,
          missing: [flag],
          next: fetchAgain
        })
      };
    case "changes_not_included":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `The brava_account answer at ${path} does not list the changes of workspace ${workspaceId}, so a waiting change cannot be ruled out.`,
          missing: [flag],
          next: fetchAgain
        })
      };
    case "changes_incomplete":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `The brava_account answer at ${path} lists only part of the changes of workspace ${workspaceId} (it says so under unavailable), so a waiting change cannot be ruled out.`,
          missing: [flag],
          next: "if that answer named only this workspace (workspaceIds), stop: more than 10 changes are waiting there, and the Lead asks the client to sign or discard them; otherwise call brava_account with include changes and workspaceIds [this workspace], save the whole answer as it came, and run this command again"
        })
      };
    case "unreadable":
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `The file at ${path} exists but cannot be read.`,
          missing: [flag],
          next: `pass a ${flag} file this tool may read`
        })
      };
    case "workspace_not_found":
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `The brava_account answer at ${path} has no workspace ${workspaceId}.`,
          missing: ["--workspace"],
          next: "pass the workspace id as brava_account lists it, or read brava_account for that workspace"
        })
      };
    default:
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `${path} is not a whole brava_account answer (data, meta and unavailable) this tool can read.`,
          missing: [flag],
          next: fetchAgain
        })
      };
  }
}

// src/use-cases/build-write-payload.ts
function runToWeights(request, deps) {
  const checked = checkInput("to-weights", toWeightsInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const { decision: decisionPath, account, workspace, strategy } = checked.input;
  const decision = readDecision(deps.json, decisionPath);
  if (!decision.ok) {
    return decision.error;
  }
  const changes = readChanges(deps.changes, account, workspace, "--account");
  if (!changes.ok) {
    return changes.error;
  }
  const built = buildWritePayload({
    decision: decision.decision,
    workspaceId: workspace,
    strategyId: strategy,
    changes: changes.changes
  });
  if (!built.ok) {
    return built.error;
  }
  return checkOutput("to-weights", toWeightsOutput, {
    schema: "to-weights.output.v1",
    ok: true,
    payload: built.payload
  });
}

// src/core/caps.ts
var EPSILON2 = 1e-9;
function round4(x) {
  return Math.round(x * 1e4) / 1e4;
}
function includesNoCase(list, value) {
  const wanted = value.toLowerCase();
  return list.some((entry) => entry.toLowerCase() === wanted);
}
function capOf(policy, dimension, key) {
  const cap2 = policy.caps[dimension];
  if (!cap2) {
    return void 0;
  }
  const same = dimension === "pool" ? (name) => name === key : (name) => name.toLowerCase() === key.toLowerCase();
  const per = Object.entries(cap2.per ?? {}).find(([name]) => same(name));
  return per ? per[1] : cap2.any;
}
function keyOf(pool, dimension) {
  return dimension === "pool" ? pool.pool : pool[dimension];
}

// src/core/policy.ts
var CAP_DIMENSIONS = ["pool", "protocol", "chain", "asset"];

// src/core/compliance.ts
function verdict(ok, unknownAs) {
  if (ok === void 0) {
    return unknownAs;
  }
  return ok ? "pass" : "fail";
}
var joined = (list) => list ? list.join(", ") : null;
function universeRules(policy, pool, unknownAs) {
  const { universe } = policy;
  const id = pool.pool;
  const rules = [
    {
      rule: `universe.status:${id}`,
      result: verdict(pool.status === void 0 ? void 0 : pool.status === "active", unknownAs),
      actual: pool.status ?? null,
      limit: "active"
    },
    {
      rule: `universe.asset:${id}`,
      result: verdict(
        universe.assets ? includesNoCase(universe.assets, pool.asset) : void 0,
        unknownAs
      ),
      actual: pool.asset,
      limit: joined(universe.assets)
    },
    {
      rule: `universe.chain:${id}`,
      result: verdict(
        universe.chains ? includesNoCase(universe.chains, pool.chain) : void 0,
        unknownAs
      ),
      actual: pool.chain,
      limit: joined(universe.chains)
    }
  ];
  const bannedProtocols = universe.bannedProtocols ?? [];
  if (bannedProtocols.length > 0) {
    rules.push({
      rule: `universe.protocol:${id}`,
      result: verdict(!includesNoCase(bannedProtocols, pool.protocol), unknownAs),
      actual: pool.protocol,
      limit: `not ${bannedProtocols.join(", ")}`
    });
  }
  const bannedCurators = universe.bannedCurators ?? [];
  if (bannedCurators.length > 0) {
    const curator = pool.curator;
    let ok;
    if (curator === void 0) {
      ok = void 0;
    } else {
      ok = curator === null || !includesNoCase(bannedCurators, curator);
    }
    rules.push({
      rule: `universe.curator:${id}`,
      result: verdict(ok, unknownAs),
      actual: curator === void 0 ? null : curator ?? "none",
      limit: `not ${bannedCurators.join(", ")}`
    });
  }
  if (universe.minPoolTvlUsd !== void 0) {
    const min = universe.minPoolTvlUsd;
    rules.push({
      rule: `universe.minPoolTvlUsd:${id}`,
      result: verdict(pool.tvlUsd === void 0 ? void 0 : pool.tvlUsd >= min, unknownAs),
      actual: pool.tvlUsd ?? null,
      limit: min
    });
  }
  return rules;
}
function limitRules(policy, weights2, pools, unknownAs) {
  const byId = new Map(pools.map((pool) => [pool.pool, pool]));
  const weighted = weights2.filter((w) => w.pct > 0);
  const rules = [];
  for (const weight2 of weighted) {
    const pool = byId.get(weight2.pool);
    if (!pool) {
      rules.push({
        rule: `pool.known:${weight2.pool}`,
        result: unknownAs,
        actual: null,
        limit: null
      });
      continue;
    }
    rules.push(...universeRules(policy, pool, unknownAs));
  }
  const someUnknown = weighted.some((w) => !byId.has(w.pool));
  for (const dimension of CAP_DIMENSIONS) {
    const sums = /* @__PURE__ */ new Map();
    const names = /* @__PURE__ */ new Map();
    for (const weight2 of weighted) {
      const pool = byId.get(weight2.pool);
      let key;
      if (dimension === "pool") {
        key = weight2.pool;
      } else if (pool) {
        key = keyOf(pool, dimension);
      } else {
        continue;
      }
      const folded = dimension === "pool" ? key : key.toLowerCase();
      if (!names.has(folded)) {
        const first = dimension === "pool" ? void 0 : pools.find((p) => keyOf(p, dimension).toLowerCase() === folded);
        names.set(folded, first ? keyOf(first, dimension) : key);
      }
      sums.set(folded, (sums.get(folded) ?? 0) + weight2.pct);
    }
    for (const [folded, sum] of sums) {
      const name = names.get(folded) ?? folded;
      const limit = capOf(policy, dimension, name);
      if (limit === void 0) {
        continue;
      }
      let ok = sum <= limit + EPSILON2;
      const actual = shown(sum, ok === false && round4(sum) <= limit);
      if (dimension !== "pool" && someUnknown && ok) {
        ok = void 0;
      }
      rules.push({
        rule: `cap.${dimension}:${name}`,
        result: verdict(ok, unknownAs),
        actual,
        limit
      });
    }
  }
  return rules;
}
function shown(exact, roundingHidesTheFail) {
  return roundingHidesTheFail ? exact : round4(exact);
}
function checkHoldings(policy, holdings, pools) {
  const rules = limitRules(policy, holdings, pools, "fail");
  return { pass: rules.every((r) => r.result === "pass"), rules };
}
function checkProposal(policy, weights2, pools) {
  const exactTotal = weights2.reduce((sum, w) => sum + w.pct, 0);
  const totalOk = Math.abs(exactTotal - 100) <= EPSILON2;
  const total = shown(exactTotal, !totalOk && round4(exactTotal) === 100);
  const rules = [
    {
      rule: "weights.total",
      result: totalOk ? "pass" : "fail",
      actual: total,
      limit: 100
    },
    ...limitRules(policy, weights2, pools, "unknown")
  ];
  return { pass: rules.every((r) => r.result === "pass"), rules };
}

// src/use-cases/read-decision-files.ts
var percent = external_exports.number().finite().min(0).max(100);
var texts = external_exports.array(external_exports.string());
var cap = external_exports.object({ any: percent.optional(), per: external_exports.record(percent).optional() }).strict();
var mandateFile = external_exports.object({
  universe: external_exports.object({
    assets: texts.optional(),
    chains: texts.optional(),
    bannedProtocols: texts.optional(),
    bannedCurators: texts.optional(),
    minPoolTvlUsd: external_exports.number().finite().optional()
  }).strict().optional(),
  caps: external_exports.object({
    pool: cap.optional(),
    protocol: cap.optional(),
    chain: cap.optional(),
    asset: cap.optional()
  }).strict().optional(),
  rebalance: external_exports.object({
    yieldWindowDays: external_exports.number().int().min(1).optional(),
    minGainPp: external_exports.number().finite().optional(),
    // At most 100 years, so the TOO_SOON date can always be written.
    minDaysBetweenMoves: external_exports.number().int().min(0).max(36500).optional(),
    breachForcesMove: external_exports.boolean().optional()
  }).strict().optional(),
  // Top-level fields the engine knowingly ignores (identity, reporting, notes; risk is v0.2).
  // Any other top-level key is refused, so a misspelled `caps` never means "no caps".
  schema: external_exports.unknown().optional(),
  client: external_exports.unknown().optional(),
  version: external_exports.unknown().optional(),
  status: external_exports.unknown().optional(),
  confirmation: external_exports.unknown().optional(),
  hash: external_exports.unknown().optional(),
  risk: external_exports.unknown().optional(),
  reporting: external_exports.unknown().optional(),
  notes: external_exports.unknown().optional()
}).strict();
var weight = external_exports.object({ pool: external_exports.string(), pct: percent });
var uniquePools = (list) => new Set(list.map((item) => item.pool)).size === list.length;
var weights = external_exports.array(weight).refine(uniquePools, { message: "a pool id repeats" });
var snapshotFile = external_exports.object({
  portfolio: external_exports.object({
    holdings: weights.refine(
      (list) => list.reduce((sum, item) => sum + item.pct, 0) <= 100 + EPSILON2,
      { message: "the holdings add up to more than 100%" }
    ),
    lastRebalanceAt: external_exports.string().datetime({ offset: true }).refine((time) => Number.isFinite(Date.parse(time)), { message: "not a real time" }).nullable().optional()
  }),
  pools: external_exports.array(
    external_exports.object({
      pool: external_exports.string(),
      chain: external_exports.string(),
      asset: external_exports.string(),
      protocol: external_exports.string(),
      curator: external_exports.string().nullable().optional(),
      status: external_exports.enum(["active", "paused", "closed"]).optional(),
      apyPct: external_exports.number().finite().optional(),
      tvlUsd: external_exports.number().finite().optional()
    })
  ).refine(uniquePools, { message: "a pool id repeats" })
});
var proposalFile = external_exports.object({ weights });
var FILE_FLAGS = [
  { field: "mandate", flag: "--mandate", from: "brava-treasury mandate set" },
  { field: "snapshot", flag: "--snapshot", from: "brava-treasury snapshot" },
  { field: "proposal", flag: "--proposal", from: "brava-treasury decide" }
];
function toCap(input) {
  return input ? { any: input.any, per: input.per } : void 0;
}
function toPolicy(mandate) {
  const caps = {};
  for (const dimension of CAP_DIMENSIONS) {
    const value = toCap(mandate.caps?.[dimension]);
    if (value) {
      caps[dimension] = value;
    }
  }
  return {
    universe: { ...mandate.universe },
    caps,
    rebalance: { ...mandate.rebalance }
  };
}
function parse(text, shape) {
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, reason: "it is not JSON" };
  }
  const parsed = shape.safeParse(json);
  if (parsed.success) {
    return { ok: true, value: parsed.data };
  }
  const reason = parsed.error.issues.map((issue) => `${issue.path.join(".") || "the file"}: ${issue.message}`).join("; ");
  return { ok: false, reason };
}
function readDecisionFiles(label, paths, reader) {
  const wanted = FILE_FLAGS.filter((file) => paths[file.field] !== void 0);
  const read = wanted.map((file) => ({ ...file, text: reader.readText(paths[file.field] ?? "") }));
  const missing = read.filter((file) => file.text === void 0);
  if (missing.length > 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${label} cannot find the files for ${missing.map((f) => f.flag).join(", ")}.`,
        missing: missing.map((f) => f.flag),
        next: `create them first: ${missing.map((f) => `${f.flag} with ${f.from}`).join("; ")}`
      })
    };
  }
  const text = (field) => read.find((file) => file.field === field)?.text ?? "";
  const mandate = parse(text("mandate"), mandateFile);
  const snapshot = parse(text("snapshot"), snapshotFile);
  const proposal = paths.proposal === void 0 ? void 0 : parse(text("proposal"), proposalFile);
  const invalid = [
    { flag: "--mandate", result: mandate },
    { flag: "--snapshot", result: snapshot },
    { flag: "--proposal", result: proposal }
  ].flatMap(({ flag, result }) => result && !result.ok ? [{ flag, reason: result.reason }] : []);
  if (invalid.length > 0 || !mandate.ok || !snapshot.ok || proposal && !proposal.ok) {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${label} cannot read ${invalid.map((f) => `${f.flag} (${f.reason})`).join(", ")}.`,
        missing: invalid.map((f) => f.flag),
        next: `fix ${invalid.map((f) => f.flag).join(" ")}: each must be a JSON file of the right shape`
      })
    };
  }
  return {
    ok: true,
    files: {
      policy: toPolicy(mandate.value),
      portfolio: {
        holdings: snapshot.value.portfolio.holdings,
        lastRebalanceAt: snapshot.value.portfolio.lastRebalanceAt
      },
      pools: snapshot.value.pools,
      proposal: proposal?.ok ? proposal.value.weights : void 0
    }
  };
}

// src/use-cases/check-compliance.ts
function runComply(request, deps) {
  const checked = checkInput("comply", complyInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readDecisionFiles("comply", checked.input, deps.reader);
  if (!read.ok) {
    return read.error;
  }
  const { policy, portfolio, pools } = read.files;
  const result = checkHoldings(policy, portfolio.holdings, pools);
  return checkOutput("comply", complyOutput, {
    schema: "comply.output.v1",
    ok: true,
    pass: result.pass,
    rules: result.rules
  });
}

// src/use-cases/check-proposal.ts
function runPolicyCheck(request, deps) {
  const checked = checkInput("policy-check", policyCheckInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readDecisionFiles("policy-check", checked.input, deps.reader);
  if (!read.ok) {
    return read.error;
  }
  const { policy, pools, proposal } = read.files;
  const result = checkProposal(policy, proposal ?? [], pools);
  return checkOutput("policy-check", policyCheckOutput, {
    schema: "policy-check.output.v1",
    ok: true,
    pass: result.pass,
    rules: result.rules
  });
}

// src/core/allocate.ts
var FULL = 1e4;
function capHundredths(cap2) {
  return Math.floor(cap2 * 100 + 1e-9);
}
function byYield(a, b) {
  const diff = (b.apyPct ?? 0) - (a.apyPct ?? 0);
  if (diff !== 0) {
    return diff;
  }
  if (a.pool === b.pool) {
    return 0;
  }
  return a.pool < b.pool ? -1 : 1;
}
function allocate(policy, eligible) {
  const used = /* @__PURE__ */ new Map();
  const usedKey = (pool, dimension) => dimension === "pool" ? `pool:${pool.pool}` : `${dimension}:${keyOf(pool, dimension).toLowerCase()}`;
  let left = FULL;
  const weights2 = [];
  for (const pool of [...eligible].sort(byYield)) {
    if (left === 0) {
      break;
    }
    let room = left;
    for (const dimension of CAP_DIMENSIONS) {
      const cap2 = capOf(policy, dimension, keyOf(pool, dimension));
      if (cap2 !== void 0) {
        const taken = used.get(usedKey(pool, dimension)) ?? 0;
        room = Math.min(room, Math.max(0, capHundredths(cap2) - taken));
      }
    }
    if (room <= 0) {
      continue;
    }
    for (const dimension of CAP_DIMENSIONS) {
      const key = usedKey(pool, dimension);
      used.set(key, (used.get(key) ?? 0) + room);
    }
    left -= room;
    weights2.push({ pool: pool.pool, pct: room / 100 });
  }
  return left === 0 ? { ok: true, weights: weights2 } : { ok: false };
}

// src/core/eligibility.ts
function exclusionOf(policy, pool) {
  const { universe } = policy;
  if (pool.status === void 0) {
    return "UNKNOWN_STATUS";
  }
  if (pool.status === "paused") {
    return "POOL_PAUSED";
  }
  if (pool.status === "closed") {
    return "POOL_CLOSED";
  }
  if (!includesNoCase(universe.assets ?? [], pool.asset)) {
    return "ASSET_NOT_ALLOWED";
  }
  if (!includesNoCase(universe.chains ?? [], pool.chain)) {
    return "CHAIN_NOT_ALLOWED";
  }
  if (includesNoCase(universe.bannedProtocols ?? [], pool.protocol)) {
    return "PROTOCOL_BANNED";
  }
  const bannedCurators = universe.bannedCurators ?? [];
  if (bannedCurators.length > 0) {
    if (pool.curator === void 0) {
      return "UNKNOWN_CURATOR";
    }
    if (pool.curator !== null && includesNoCase(bannedCurators, pool.curator)) {
      return "CURATOR_BANNED";
    }
  }
  if (universe.minPoolTvlUsd !== void 0) {
    if (pool.tvlUsd === void 0) {
      return "UNKNOWN_TVL";
    }
    if (pool.tvlUsd < universe.minPoolTvlUsd) {
      return "POOL_TOO_SMALL";
    }
  }
  if (pool.apyPct === void 0) {
    return "UNKNOWN_YIELD";
  }
  return void 0;
}
function eligiblePools(policy, pools) {
  const result = { eligible: [], excluded: [] };
  for (const pool of pools) {
    const reason = exclusionOf(policy, pool);
    if (reason === void 0) {
      result.eligible.push(pool);
    } else {
      result.excluded.push({ pool: pool.pool, reason });
    }
  }
  return result;
}

// src/core/decide.ts
var DAY_MS = 864e5;
var YIELD_WINDOW_DAYS = 30;
function insufficient(reason, missing, flip, gainPp = null) {
  return { outcome: "INSUFFICIENT_DATA", reason, weights: [], gainPp, flip, missing };
}
function missingFields(policy) {
  const missing = [];
  if (policy.universe.assets === void 0) {
    missing.push("mandate.universe.assets");
  }
  if (policy.universe.chains === void 0) {
    missing.push("mandate.universe.chains");
  }
  if (policy.rebalance.minGainPp === void 0) {
    missing.push("mandate.rebalance.minGainPp");
  }
  if (policy.rebalance.minDaysBetweenMoves === void 0) {
    missing.push("mandate.rebalance.minDaysBetweenMoves");
  }
  if (policy.rebalance.breachForcesMove === void 0) {
    missing.push("mandate.rebalance.breachForcesMove");
  }
  return missing.sort();
}
function yieldOf(weights2, byId) {
  return weights2.reduce((sum, w) => sum + w.pct * (byId.get(w.pool)?.apyPct ?? 0) / 100, 0);
}
function sameWeights(a, b) {
  const asSet = (ws) => new Set(ws.filter((w) => w.pct > 0).map((w) => `${w.pool}\0${Math.round(w.pct * 100)}`));
  const left = asSet(a);
  const right = asSet(b);
  return left.size === right.size && [...left].every((entry) => right.has(entry));
}
function decide(policy, portfolio, pools, now) {
  const missing = missingFields(policy);
  const { minGainPp, minDaysBetweenMoves, breachForcesMove } = policy.rebalance;
  if (missing.length > 0 || minGainPp === void 0 || minDaysBetweenMoves === void 0 || breachForcesMove === void 0) {
    return insufficient(
      "MISSING_FIELD",
      missing,
      `a mandate with ${missing.join(", ")} would let the engine decide`
    );
  }
  const windowDays = policy.rebalance.yieldWindowDays ?? YIELD_WINDOW_DAYS;
  if (windowDays !== YIELD_WINDOW_DAYS) {
    return insufficient(
      "YIELD_WINDOW_UNAVAILABLE",
      [`snapshot.pools[].apy${windowDays}d`],
      "a 30-day yield window would let the engine decide"
    );
  }
  const byId = new Map(pools.map((pool) => [pool.pool, pool]));
  const held = portfolio.holdings.filter((w) => w.pct > 0);
  const unknownHeld = held.filter((w) => byId.get(w.pool)?.apyPct === void 0);
  if (unknownHeld.length > 0) {
    return insufficient(
      "MISSING_POOL_DATA",
      unknownHeld.map((w) => `snapshot.pools.${w.pool}`),
      "data for every held pool would let the engine decide"
    );
  }
  const target = allocate(policy, eligiblePools(policy, pools).eligible);
  if (!target.ok) {
    return insufficient(
      "NOT_ENOUGH_POOLS",
      [],
      "more pools that pass the filters, or wider caps, would let 100% be placed"
    );
  }
  const gainPp = round4(yieldOf(target.weights, byId) - yieldOf(portfolio.holdings, byId));
  const hold = (reason, flip) => ({
    outcome: "HOLD",
    reason,
    weights: held.map((w) => ({ pool: w.pool, pct: w.pct })),
    gainPp,
    flip,
    missing: []
  });
  const historyUnknown = portfolio.lastRebalanceAt === void 0;
  const unknownHistory = () => insufficient(
    "UNKNOWN_REBALANCE_HISTORY",
    ["snapshot.portfolio.lastRebalanceAt"],
    "a known last rebalance date would let the engine decide",
    gainPp
  );
  const unforced = () => {
    if (sameWeights(target.weights, held)) {
      return hold(
        "AT_TARGET",
        "a pool with a higher 30-day yield within the caps would give REBALANCE"
      );
    }
    if (gainPp < minGainPp) {
      return hold(
        "GAIN_BELOW_MINIMUM",
        `a gain of at least ${String(minGainPp)} points would give REBALANCE`
      );
    }
    const last = portfolio.lastRebalanceAt;
    if (typeof last === "string") {
      const lastMs = new Date(last).getTime();
      const waitMs = minDaysBetweenMoves * DAY_MS;
      if (new Date(now).getTime() - lastMs < waitMs) {
        return hold(
          "TOO_SOON",
          `from ${new Date(lastMs + waitMs).toISOString()} the same data would give REBALANCE`
        );
      }
    }
    if (historyUnknown) {
      return unknownHistory();
    }
    return {
      outcome: "REBALANCE",
      reason: "GAIN_ABOVE_MINIMUM",
      weights: target.weights,
      gainPp,
      flip: `a gain below ${String(minGainPp)} points would give HOLD`,
      missing: []
    };
  };
  const knownBreach = checkHoldings(policy, portfolio.holdings, pools).rules.some(
    (rule) => rule.result === "fail" && rule.actual !== null
  );
  if (breachForcesMove && knownBreach) {
    if (historyUnknown) {
      return unknownHistory();
    }
    return {
      outcome: "REBALANCE",
      reason: "LIMIT_BREACH",
      weights: target.weights,
      gainPp,
      flip: `holding within every limit would give ${unforced().outcome}`,
      missing: []
    };
  }
  return unforced();
}

// src/use-cases/decide-rebalance.ts
function runDecide(request, deps) {
  const checked = checkInput("decide", decideInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  if (!Number.isFinite(Date.parse(checked.input.now))) {
    return makeError("INVALID_INPUT", {
      message: `decide got --now ${checked.input.now}, which is not a real time.`,
      missing: ["--now"],
      next: "pass --now as an ISO time with a zone between -23:59 and +23:59, like 2026-12-15T11:00:00Z"
    });
  }
  const read = readDecisionFiles(
    "decide",
    { mandate: checked.input.mandate, snapshot: checked.input.snapshot },
    deps.reader
  );
  if (!read.ok) {
    return read.error;
  }
  const { policy, portfolio, pools } = read.files;
  const decision = decide(policy, portfolio, pools, checked.input.now);
  return checkOutput("decide", decideOutput, {
    schema: "decide.output.v1",
    ok: true,
    outcome: decision.outcome,
    reason: decision.reason,
    weights: decision.weights,
    gainPp: decision.gainPp,
    flip: decision.flip,
    missing: decision.missing
  });
}

// data/workspace-files.json
var workspace_files_default = [
  { name: "account.json", from: "brava_account (depth 3)" },
  { name: "markets.json", from: "brava_markets (with history)" },
  { name: "activity.json", from: "brava_activity (last 30 days)" },
  { name: "mandate.json", from: "brava-treasury mandate set" },
  { name: "snapshot.json", from: "brava-treasury snapshot" },
  { name: "team.json", from: "the team install (TT-6)" },
  { name: "journal.jsonl", from: "brava-treasury journal append" }
];

// src/core/doctor.ts
var MINIMUM_NODE = "20.0.0";
function pathInFolder(dir, name) {
  return dir.endsWith("/") ? `${dir}${name}` : `${dir}/${name}`;
}
function isNodeSupported(nodeVersion, minimum = MINIMUM_NODE) {
  const parse2 = (version) => version.replace(/^v/, "").split(".").map(Number);
  const have = parse2(nodeVersion);
  const need = parse2(minimum);
  for (let i = 0; i < need.length; i++) {
    const a = have[i] ?? 0;
    const b = need[i] ?? 0;
    if (Number.isNaN(a)) {
      return false;
    }
    if (a !== b) {
      return a > b;
    }
  }
  return true;
}
function doctorAnswer(args) {
  return {
    schema: "doctor.output.v1",
    ok: true,
    version: args.version,
    node: {
      version: args.nodeVersion,
      minimum: MINIMUM_NODE,
      supported: isNodeSupported(args.nodeVersion)
    },
    dir: args.dir,
    files: args.files.map((file, i) => ({
      name: file.name,
      present: args.present[i] === true,
      from: file.from
    }))
  };
}

// src/use-cases/doctor.ts
var WORKSPACE_FILES = workspace_files_default;
function runDoctor(request, deps) {
  const checked = checkInput("doctor", doctorInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const dir = checked.input.in ?? ".";
  const answer = doctorAnswer({
    version: deps.runtime.version,
    nodeVersion: deps.runtime.nodeVersion,
    dir,
    files: WORKSPACE_FILES,
    present: WORKSPACE_FILES.map((file) => deps.files.exists(pathInFolder(dir, file.name)))
  });
  return checkOutput("doctor", doctorOutput, answer);
}

// data/team.json
var team_default = {
  ruleCount: 12,
  rulesCheck: "e2ee1cdc",
  roles: [
    {
      role: "lead",
      name: "Brava \xB7 Treasury Lead"
    },
    {
      role: "yield-analyst",
      name: "Brava \xB7 Yield Analyst"
    },
    {
      role: "policy-officer",
      name: "Brava \xB7 Policy Officer"
    },
    {
      role: "allocator",
      name: "Brava \xB7 Allocator"
    },
    {
      role: "diarist",
      name: "Brava \xB7 Diarist"
    }
  ]
};

// src/core/team.ts
function expectedEcho(name, ruleCount, rulesCheck) {
  return `Ready: ${name}, rules 1-${ruleCount} received, check ${rulesCheck}`;
}
function repeatedRole(bots) {
  const seen = /* @__PURE__ */ new Set();
  for (const bot of bots) {
    if (seen.has(bot.role)) {
      return bot.role;
    }
    seen.add(bot.role);
  }
  return null;
}
function teamStatusRows(team, roles, ruleCount, rulesCheck) {
  return roles.map(({ role, name }) => {
    const row = team.bots.find((bot) => bot.role === role);
    const installed = row !== void 0 && row.name === name;
    const ready = installed && row.reply.trim() === expectedEcho(name, ruleCount, rulesCheck);
    return { role, installed, ready };
  });
}

// src/use-cases/team-status.ts
var TEAM = teamDataV1.parse(team_default);
function runTeamStatus(request, deps) {
  const checked = checkInput("team-status", teamStatusInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const teamPath = checked.input.team;
  const read = deps.json.read(teamPath);
  if (!read.ok && read.problem === "missing") {
    return makeError("MISSING_INPUT", {
      message: `No team file at ${teamPath}.`,
      missing: ["--team"],
      next: "follow treasury.md: the installer writes the team file, then run team status again"
    });
  }
  if (!read.ok && read.problem === "unreadable") {
    return makeError("INVALID_INPUT", {
      message: `The team file at ${teamPath} exists but cannot be read.`,
      missing: ["--team"],
      next: "make the team file readable by this tool, then run team status again"
    });
  }
  const parsed = read.ok ? teamFileV1.safeParse(read.value) : void 0;
  if (!parsed || !parsed.success) {
    return makeError("INVALID_INPUT", {
      message: `${teamPath} is not a team.v1 file.`,
      missing: ["--team"],
      next: "write the team file again as treasury.md shows"
    });
  }
  const twice = repeatedRole(parsed.data.bots);
  if (twice !== null) {
    return makeError("INVALID_INPUT", {
      message: `${teamPath} lists the role ${twice} more than once.`,
      missing: ["--team"],
      next: "keep one row per role"
    });
  }
  const bots = teamStatusRows(parsed.data, TEAM.roles, TEAM.ruleCount, TEAM.rulesCheck);
  return checkOutput("team-status", teamStatusOutput, {
    schema: "team-status.output.v1",
    ok: true,
    ready: bots.every((bot) => bot.ready),
    bots
  });
}

// src/core/verify.ts
var UNNAMED_POOL = "weights.(unnamed pool)";
function compareSavedChange(args) {
  const onStrategy = changesOnStrategy(args.changes, args.strategyId);
  if (onStrategy.length === 0) {
    return { match: false, differences: [{ path: "change", expected: "saved", actual: null }] };
  }
  if (onStrategy.length > 1) {
    return {
      match: false,
      differences: [{ path: "change", expected: 1, actual: onStrategy.length }]
    };
  }
  const change = onStrategy[0];
  const saved = change.weights ?? [];
  const differences = [];
  for (const { pool, pct } of args.weights) {
    const actual = saved.find((w) => w.poolSlug === pool)?.weightPct ?? null;
    const matches = actual === null ? withinTolerance(pct, 0) : withinTolerance(actual, pct);
    if (!matches) {
      differences.push({ path: `weights.${pool}`, expected: pct, actual });
    }
  }
  const decided = new Set(args.weights.map((w) => w.pool));
  for (const extra of saved.filter((w) => w.poolSlug === null || !decided.has(w.poolSlug))) {
    differences.push({
      path: extra.poolSlug === null ? UNNAMED_POOL : `weights.${extra.poolSlug}`,
      expected: null,
      actual: extra.weightPct
    });
  }
  if (change.movementCount > 0) {
    differences.push({ path: "movements", expected: 0, actual: change.movementCount });
  }
  const cancels = change.withdrawalCancelCount ?? 0;
  if (cancels > 0) {
    differences.push({ path: "withdrawalCancels", expected: 0, actual: cancels });
  }
  return { match: differences.length === 0, differences };
}

// src/use-cases/verify-saved-change.ts
function runVerifyChange(request, deps) {
  const checked = checkInput("verify-change", verifyChangeInput, request);
  if (!checked.ok) {
    return checked.error;
  }
  const { decision: decisionPath, readBack, workspace, strategy } = checked.input;
  const decision = readDecision(deps.json, decisionPath);
  if (!decision.ok) {
    return decision.error;
  }
  const weights2 = saveableWeights(decision.decision);
  if (!weights2.ok) {
    return weights2.error;
  }
  const changes = readChanges(deps.changes, readBack, workspace, "--read-back");
  if (!changes.ok) {
    return changes.error;
  }
  const compared = compareSavedChange({
    weights: weights2.weights,
    strategyId: strategy,
    changes: changes.changes
  });
  return checkOutput("verify-change", verifyChangeOutput, {
    schema: "verify-change.output.v1",
    ok: true,
    match: compared.match,
    differences: compared.differences
  });
}

// src/use-cases/index.ts
var USE_CASES = {
  doctor: runDoctor,
  comply: runComply,
  decide: runDecide,
  "policy-check": runPolicyCheck,
  "journal-append": runAppendJournal,
  "team-status": runTeamStatus,
  "to-weights": runToWeights,
  "verify-change": runVerifyChange
};

// src/use-cases/not-implemented.ts
function runNotImplemented(command, request) {
  const label = command.words.join(" ");
  const checked = checkInput(label, command.input, request);
  if (!checked.ok) {
    return checked.error;
  }
  return checkOutput(
    label,
    errorV1,
    makeError("NOT_IMPLEMENTED", {
      message: `${label} is not built yet.`,
      next: `this command is not built yet; these work in this version: ${Object.keys(USE_CASES).join(", ")}`
    })
  );
}

// src/adapters/cli/run.ts
var COMMAND_LIST_HINT = `run brava-treasury doctor; commands: ${COMMANDS.map((c) => c.words.join(" ")).join(", ")}`;
function print(answer) {
  return { stdout: `${JSON.stringify(answer, null, 2)}
`, exitCode: answer.ok ? 0 : 1 };
}
function readFlags(label, args) {
  const request = /* @__PURE__ */ Object.create(null);
  const invalid = (message, flag) => ({
    ok: false,
    error: makeError("INVALID_INPUT", {
      message,
      missing: [flag],
      next: `pass each flag once, as --flag <value>; write each flag as the flag, a space, then its value, like --now <ISO time>`
    })
  });
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i] ?? "";
    const value = args[i + 1];
    if (!flag.startsWith("--") || flag.length === 2) {
      return invalid(`${label} got "${flag}" where a --flag was expected.`, flag);
    }
    if (flag.includes("=")) {
      const name = flag.split("=")[0] ?? flag;
      return invalid(`${label} got "${flag}": write ${name} <value>, not ${name}=<value>.`, name);
    }
    if (!/^--[a-z][a-z0-9-]*$/.test(flag)) {
      return invalid(
        `${label} got ${flag}: flag names are lowercase letters, digits and dashes.`,
        flag
      );
    }
    if (value === void 0 || value.startsWith("--")) {
      return invalid(`${label} got ${flag} without a value.`, flag);
    }
    const field = fieldOfFlagName(flag.slice(2));
    if (field === "schema" || Object.hasOwn(request, field)) {
      return invalid(`${label} got ${flag} more than once or as a reserved name.`, flag);
    }
    request[field] = value;
  }
  return { ok: true, request };
}
function findCommand(words) {
  return COMMANDS.find(
    (c) => c.words.length === words.length && c.words.every((w, i) => w === words[i])
  );
}
function run(argv, deps) {
  const firstFlag = argv.findIndex((arg) => arg.startsWith("--"));
  const words = firstFlag === -1 ? argv : argv.slice(0, firstFlag);
  const flagArgs = firstFlag === -1 ? [] : argv.slice(firstFlag);
  if (words.length === 0) {
    return print(
      makeError("MISSING_INPUT", {
        message: "No command given.",
        missing: ["command"],
        next: COMMAND_LIST_HINT
      })
    );
  }
  const command = findCommand(words);
  if (!command) {
    return print(
      makeError("UNKNOWN_COMMAND", {
        message: `Unknown command: ${words.join(" ")}.`,
        next: COMMAND_LIST_HINT
      })
    );
  }
  const label = command.words.join(" ");
  const flags = readFlags(label, flagArgs);
  if (!flags.ok) {
    return print(flags.error);
  }
  const request = { schema: `${command.id}.input.v1`, ...flags.request };
  const useCase = USE_CASES[command.id] ?? ((req) => runNotImplemented(command, req));
  return print(useCase(request, deps));
}

// src/adapters/cli/main.ts
function main() {
  try {
    const result = run(process.argv.slice(2), {
      runtime: nodeRuntime(),
      files: diskFileProbe,
      json: diskJsonFiles,
      changes: fileChangeReader(diskJsonFiles),
      journal: diskJournalWriter,
      reader: diskFileReader
    });
    process.stdout.write(result.stdout);
    process.exitCode = result.exitCode;
  } catch (error) {
    const answer = makeError("INTERNAL_ERROR", {
      message: `brava-treasury failed unexpectedly: ${error instanceof Error ? error.message : String(error)}.`,
      next: "report this to Brava with the command you ran"
    });
    process.stdout.write(`${JSON.stringify(answer, null, 2)}
`);
    process.exitCode = 1;
  }
}
main();
