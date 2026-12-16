// FILE: Assets/BR2/Game/G_05bz_csalad_1.cs
/* ==== AUTOMATIKUSAN GENERÁLT (forras/tools/csalad.py) – az ugyvedhez.hu család-figurái (family3d v2: arc-mimika, ötujjú kéz, tincses haj, szél) ==== */
// BALATON REGATTA 2.0 – 05bz-csalad.js, 1. darab (eredeti sorok: 1–1868).
using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        // ------------------------------------------------------------------ a fájl betöltése (mindhárom darab)
        static void Load_05bz()
        {
            Load_05bz_1();
            Load_05bz_2();
            Load_05bz_3();
        }

        /// A JS-ben a const BGU = (() => {…})(); stb. azonnal kiértékelődik – itt a statikus osztályok
        /// inicializálását ugyanebben a sorrendben kényszerítjük.
        static void Load_05bz_1()
        {
            RuntimeHelpers.RunClassConstructor(typeof(BGU).TypeHandle);
            RuntimeHelpers.RunClassConstructor(typeof(WINDM).TypeHandle);
            RuntimeHelpers.RunClassConstructor(typeof(HAIRM).TypeHandle);
            RuntimeHelpers.RunClassConstructor(typeof(HANDM).TypeHandle);
            RuntimeHelpers.RunClassConstructor(typeof(FACEM).TypeHandle);
        }

        // ==================================================================================================
        // const BGU = (() => { … })();  – a three.js BufferGeometryUtils (addons) másolata
        // ==================================================================================================
        public static class BGU
        {
            // const { BufferAttribute, BufferGeometry, Float32BufferAttribute, InstancedBufferAttribute, InterleavedBuffer,
            //         InterleavedBufferAttribute, TriangleFanDrawMode, TriangleStripDrawMode, TrianglesDrawMode, Vector3 } = THREE;
            // (C#-ban THREE.… minősítéssel érjük el őket.)

            // ---- segédek a JS dinamikus eléréséhez (attribute[getters[k]](i), ~~x, BYTES_PER_ELEMENT)
            static readonly List<string> _getters = new List<string> { "getX", "getY", "getZ", "getW" };
            static readonly List<string> _setters = new List<string> { "setX", "setY", "setZ", "setW" };

            static double _get(THREE.BufferAttribute a, string name, int i)
            {
                switch (name) { case "getX": return a.getX(i); case "getY": return a.getY(i); case "getZ": return a.getZ(i); default: return a.getW(i); }
            }

            static void _set(THREE.BufferAttribute a, string name, int i, double v)
            {
                switch (name) { case "setX": a.setX(i, v); break; case "setY": a.setY(i, v); break; case "setZ": a.setZ(i, v); break; default: a.setW(i, v); break; }
            }

            /// JS ~~x (ToInt32).
            static int _i32(double v)
            {
                if (double.IsNaN(v) || double.IsInfinity(v)) return 0;
                double t = System.Math.Truncate(v);
                double m = t % 4294967296.0;
                if (m < 0) m += 4294967296.0;
                return unchecked((int)(uint)m);
            }

            /// TypedArray.BYTES_PER_ELEMENT az itemType szerint.
            static int _bpe(THREE.BufferAttribute a)
            {
                switch (a.itemType) { case "Uint8": return 1; case "Uint16": return 2; default: return 4; }
            }

            /// new attr.constructor(tömb, itemSize, normalized) – azonos fajtájú attribútum.
            static THREE.BufferAttribute _sameKind(THREE.BufferAttribute attr, float[] array, int itemSize, bool normalized)
            {
                THREE.BufferAttribute r;
                if (attr is THREE.InstancedBufferAttribute ia) r = new THREE.InstancedBufferAttribute(array, itemSize, normalized, ia.meshPerAttribute);
                else r = new THREE.BufferAttribute(array, itemSize, normalized);
                r.itemType = attr.itemType;
                return r;
            }

            static List<THREE.BufferAttribute> _morph(THREE.BufferGeometry g, string name)
            {
                if (g.morphAttributes == null) return null;
                return g.morphAttributes.get(name);
            }

            // BR2-TODO: a rétegben nincs InterleavedBuffer / InterleavedBufferAttribute; csak az interleaveAttributes
            // használja, ezért itt egy minimális helyi megfelelő áll.
            public sealed class InterleavedBuffer : JsObj
            {
                public float[] array;
                public int stride;
                public InterleavedBuffer(float[] array, int stride) { this.array = array; this.stride = stride; }
            }

            public sealed class InterleavedBufferAttribute : JsObj
            {
                public InterleavedBuffer data;
                public int itemSize, offset;
                public bool normalized;
                public bool isInterleavedBufferAttribute => true;
                public InterleavedBufferAttribute(InterleavedBuffer data, int itemSize, int offset, bool normalized = false)
                { this.data = data; this.itemSize = itemSize; this.offset = offset; this.normalized = normalized; }
                public int count => data.array.Length / data.stride;
                public double getX(int i) => data.array[i * data.stride + offset];
                public double getY(int i) => data.array[i * data.stride + offset + 1];
                public double getZ(int i) => data.array[i * data.stride + offset + 2];
                public double getW(int i) => data.array[i * data.stride + offset + 3];
                public InterleavedBufferAttribute setX(int i, double v) { data.array[i * data.stride + offset] = (float)v; return this; }
                public InterleavedBufferAttribute setY(int i, double v) { data.array[i * data.stride + offset + 1] = (float)v; return this; }
                public InterleavedBufferAttribute setZ(int i, double v) { data.array[i * data.stride + offset + 2] = (float)v; return this; }
                public InterleavedBufferAttribute setW(int i, double v) { data.array[i * data.stride + offset + 3] = (float)v; return this; }
            }

            static void _iset(InterleavedBufferAttribute a, string name, int i, double v)
            {
                switch (name) { case "setX": a.setX(i, v); break; case "setY": a.setY(i, v); break; case "setZ": a.setZ(i, v); break; default: a.setW(i, v); break; }
            }

            public static THREE.BufferGeometry computeMikkTSpaceTangents(THREE.BufferGeometry geometry, JsObj MikkTSpace, bool negateSign = true)
            {

                if (MikkTSpace == null || !MikkTSpace.truthy("isReady"))
                {

                    throw new Exception("BufferGeometryUtils: Initialized MikkTSpace library required.");

                }

                if (!geometry.hasAttribute("position") || !geometry.hasAttribute("normal") || !geometry.hasAttribute("uv"))
                {

                    throw new Exception("BufferGeometryUtils: Tangents require \"position\", \"normal\", and \"uv\" attributes.");

                }

                float[] getAttributeArray(THREE.BufferAttribute attribute)
                {

                    if (attribute.normalized || attribute.isInterleavedBufferAttribute)
                    {

                        var dstArray = new float[attribute.count * attribute.itemSize];

                        for (int i = 0, j = 0; i < attribute.count; i++)
                        {

                            dstArray[j++] = (float)attribute.getX(i);
                            dstArray[j++] = (float)attribute.getY(i);

                            if (attribute.itemSize > 2)
                            {

                                dstArray[j++] = (float)attribute.getZ(i);

                            }

                        }

                        return dstArray;

                    }

                    if (attribute.itemType == "Float32")
                    {

                        return attribute.array;

                    }

                    return (float[])attribute.array.Clone();

                }

                // MikkTSpace algorithm requires non-indexed input.

                var _geometry = geometry.index != null ? geometry.toNonIndexed() : geometry;

                // Compute vertex tangents.

                var tangents = MikkTSpace.Get<Func<float[], float[], float[], float[]>>("generateTangents")(

                    getAttributeArray(_geometry.attributes.position),
                    getAttributeArray(_geometry.attributes.normal),
                    getAttributeArray(_geometry.attributes.uv)

                );

                // Texture coordinate convention of glTF differs from the apparent
                // default of the MikkTSpace library; .w component must be flipped.

                if (negateSign)
                {

                    for (int i = 3; i < tangents.Length; i += 4)
                    {

                        tangents[i] *= -1;

                    }

                }

                //

                _geometry.setAttribute("tangent", new THREE.BufferAttribute(tangents, 4));

                if (geometry != _geometry)
                {

                    geometry.copy(_geometry);

                }

                return geometry;

            }

            /**
             * @param  {Array<BufferGeometry>} geometries
             * @param  {Boolean} useGroups
             * @return {BufferGeometry}
             */
            public static THREE.BufferGeometry mergeGeometries(IList<THREE.BufferGeometry> geometries, bool useGroups = false)
            {

                var isIndexed = geometries[0].index != null;

                var attributesUsed = new HashSet<string>(geometries[0].attributes.Keys);
                var morphAttributesUsed = new HashSet<string>((geometries[0].morphAttributes ?? new Dictionary<string, List<THREE.BufferAttribute>>()).Keys);

                var attributes = new Dictionary<string, List<THREE.BufferAttribute>>();
                var morphAttributes = new Dictionary<string, List<List<THREE.BufferAttribute>>>();

                var morphTargetsRelative = geometries[0].morphTargetsRelative;

                var mergedGeometry = new THREE.BufferGeometry();

                int offset = 0;

                for (int i = 0; i < geometries.Count; ++i)
                {

                    var geometry = geometries[i];
                    int attributesCount = 0;

                    // ensure that all geometries are indexed, or none

                    if (isIndexed != (geometry.index != null))
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
                        return null;

                    }

                    // gather attributes, exit early if they're different

                    foreach (var name in geometry.attributes.Keys)
                    {

                        if (!attributesUsed.has(name))
                        {

                            console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure \"" + name + "\" attribute exists among all geometries, or in none of them.");
                            return null;

                        }

                        if (!attributes.ContainsKey(name)) attributes[name] = new List<THREE.BufferAttribute>();

                        attributes[name].push(geometry.attributes.get(name));

                        attributesCount++;

                    }

                    // ensure geometries have the same number of attributes

                    if (attributesCount != attributesUsed.Count)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
                        return null;

                    }

                    // gather morph attributes, exit early if they're different

                    if (morphTargetsRelative != geometry.morphTargetsRelative)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
                        return null;

                    }

                    if (geometry.morphAttributes != null)
                        foreach (var name in geometry.morphAttributes.Keys)
                        {

                            if (!morphAttributesUsed.has(name))
                            {

                                console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
                                return null;

                            }

                            if (!morphAttributes.ContainsKey(name)) morphAttributes[name] = new List<List<THREE.BufferAttribute>>();

                            morphAttributes[name].push(geometry.morphAttributes[name]);

                        }

                    if (useGroups)
                    {

                        int count;

                        if (isIndexed)
                        {

                            count = geometry.index.count;

                        }
                        else if (geometry.attributes.position != null)
                        {

                            count = geometry.attributes.position.count;

                        }
                        else
                        {

                            console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
                            return null;

                        }

                        mergedGeometry.addGroup(offset, count, i);

                        offset += count;

                    }

                }

                // merge indices

                if (isIndexed)
                {

                    double indexOffset = 0;
                    var mergedIndex = new List<double>();

                    for (int i = 0; i < geometries.Count; ++i)
                    {

                        var index = geometries[i].index;

                        for (int j = 0; j < index.count; ++j)
                        {

                            mergedIndex.push(index.getX(j) + indexOffset);

                        }

                        indexOffset += geometries[i].attributes.position.count;

                    }

                    mergedGeometry.setIndex(mergedIndex);

                }

                // merge attributes

                foreach (var name in attributes.Keys)
                {

                    var mergedAttribute = mergeAttributes(attributes[name]);

                    if (mergedAttribute == null)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " attribute.");
                        return null;

                    }

                    mergedGeometry.setAttribute(name, mergedAttribute);

                }

                // merge morph attributes

                foreach (var name in morphAttributes.Keys)
                {

                    var numMorphTargets = morphAttributes[name][0].Count;

                    if (numMorphTargets == 0) break;

                    mergedGeometry.morphAttributes = mergedGeometry.morphAttributes ?? new Dictionary<string, List<THREE.BufferAttribute>>();
                    mergedGeometry.morphAttributes[name] = new List<THREE.BufferAttribute>();

                    for (int i = 0; i < numMorphTargets; ++i)
                    {

                        var morphAttributesToMerge = new List<THREE.BufferAttribute>();

                        for (int j = 0; j < morphAttributes[name].Count; ++j)
                        {

                            morphAttributesToMerge.push(morphAttributes[name][j][i]);

                        }

                        var mergedMorphAttribute = mergeAttributes(morphAttributesToMerge);

                        if (mergedMorphAttribute == null)
                        {

                            console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " morphAttribute.");
                            return null;

                        }

                        mergedGeometry.morphAttributes[name].push(mergedMorphAttribute);

                    }

                }

                return mergedGeometry;

            }

            /**
             * @param {Array<BufferAttribute>} attributes
             * @return {BufferAttribute}
             */
            public static THREE.BufferAttribute mergeAttributes(IList<THREE.BufferAttribute> attributes)
            {

                string TypedArray = null;
                int? itemSize = null;
                bool? normalized = null;
                int gpuType = -1;
                int arrayLength = 0;

                for (int i = 0; i < attributes.Count; ++i)
                {

                    var attribute = attributes[i];

                    if (TypedArray == null) TypedArray = attribute.itemType;
                    if (TypedArray != attribute.itemType)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
                        return null;

                    }

                    if (itemSize == null) itemSize = attribute.itemSize;
                    if (itemSize != attribute.itemSize)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
                        return null;

                    }

                    if (normalized == null) normalized = attribute.normalized;
                    if (normalized != attribute.normalized)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
                        return null;

                    }

                    // BR2-TODO: a rétegben nincs BufferAttribute.gpuType; a three.js alapértéke (FloatType) áll minden attribútumon.
                    int attrGpuType = THREE.FloatType;
                    if (gpuType == -1) gpuType = attrGpuType;
                    if (gpuType != attrGpuType)
                    {

                        console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.");
                        return null;

                    }

                    arrayLength += attribute.count * itemSize.Value;

                }

                var array = new float[arrayLength];
                var result = new THREE.BufferAttribute(array, itemSize ?? 1, normalized ?? false);
                result.itemType = TypedArray ?? "Float32";
                int offset = 0;

                for (int i = 0; i < attributes.Count; ++i)
                {

                    var attribute = attributes[i];
                    if (attribute.isInterleavedBufferAttribute)
                    {

                        int tupleOffset = offset / itemSize.Value;
                        for (int j = 0, l = attribute.count; j < l; j++)
                        {

                            for (int c = 0; c < itemSize; c++)
                            {

                                var value = attribute.getComponent(j, c);
                                result.setComponent(j + tupleOffset, c, value);

                            }

                        }

                    }
                    else
                    {

                        array.set(attribute.array, offset);

                    }

                    offset += attribute.count * itemSize.Value;

                }

                // if ( gpuType !== undefined ) result.gpuType = gpuType;
                // BR2-TODO: a rétegben nincs gpuType mező – nincs mit beírni.

                return result;

            }

            /**
             * @param {BufferAttribute}
             * @return {BufferAttribute}
             */
            public static THREE.BufferAttribute deepCloneAttribute(THREE.BufferAttribute attribute)
            {

                // BR2-TODO: isInstancedInterleavedBufferAttribute – a rétegben nincs ilyen (mindig hamis).
                if (attribute.isInterleavedBufferAttribute)
                {

                    return deinterleaveAttribute(attribute);

                }

                if (attribute.isInstancedBufferAttribute)
                {

                    return new THREE.InstancedBufferAttribute(new float[0], attribute.itemSize).copy(attribute);

                }

                return new THREE.BufferAttribute(new float[0], attribute.itemSize).copy(attribute);

            }

            /**
             * @param {Array<BufferAttribute>} attributes
             * @return {Array<InterleavedBufferAttribute>}
             */
            public static List<InterleavedBufferAttribute> interleaveAttributes(IList<THREE.BufferAttribute> attributes)
            {

                // Interleaves the provided attributes into an InterleavedBuffer and returns
                // a set of InterleavedBufferAttributes for each attribute
                string TypedArray = null;
                int arrayLength = 0;
                int stride = 0;

                // calculate the length and type of the interleavedBuffer
                for (int i = 0, l = attributes.Count; i < l; ++i)
                {

                    var attribute = attributes[i];

                    if (TypedArray == null) TypedArray = attribute.itemType;
                    if (TypedArray != attribute.itemType)
                    {

                        console.error("AttributeBuffers of different types cannot be interleaved");
                        return null;

                    }

                    arrayLength += attribute.array.Length;
                    stride += attribute.itemSize;

                }

                // Create the set of buffer attributes
                var interleavedBuffer = new InterleavedBuffer(new float[arrayLength], stride);
                int offset = 0;
                var res = new List<InterleavedBufferAttribute>();
                var getters = _getters;
                var setters = _setters;

                for (int j = 0, l = attributes.Count; j < l; j++)
                {

                    var attribute = attributes[j];
                    var itemSize = attribute.itemSize;
                    var count = attribute.count;
                    var iba = new InterleavedBufferAttribute(interleavedBuffer, itemSize, offset, attribute.normalized);
                    res.push(iba);

                    offset += itemSize;

                    // Move the data for each attribute into the new interleavedBuffer
                    // at the appropriate offset
                    for (int c = 0; c < count; c++)
                    {

                        for (int k = 0; k < itemSize; k++)
                        {

                            _iset(iba, setters[k], c, _get(attribute, getters[k], c));

                        }

                    }

                }

                return res;

            }

            // returns a new, non-interleaved version of the provided attribute
            public static THREE.BufferAttribute deinterleaveAttribute(THREE.BufferAttribute attribute)
            {

                // BR2-TODO: attribute.data.array.constructor – a rétegben az itemType őrzi a típust.
                var cons = attribute.itemType;
                var count = attribute.count;
                var itemSize = attribute.itemSize;
                var normalized = attribute.normalized;

                var array = new float[count * itemSize];
                THREE.BufferAttribute newAttribute;
                bool isInstancedInterleavedBufferAttribute = false; // BR2-TODO: nincs ilyen a rétegben
                if (isInstancedInterleavedBufferAttribute)
                {

                    newAttribute = new THREE.InstancedBufferAttribute(array, itemSize, normalized, (attribute as THREE.InstancedBufferAttribute)?.meshPerAttribute ?? 1);

                }
                else
                {

                    newAttribute = new THREE.BufferAttribute(array, itemSize, normalized);

                }
                newAttribute.itemType = cons;

                for (int i = 0; i < count; i++)
                {

                    newAttribute.setX(i, attribute.getX(i));

                    if (itemSize >= 2)
                    {

                        newAttribute.setY(i, attribute.getY(i));

                    }

                    if (itemSize >= 3)
                    {

                        newAttribute.setZ(i, attribute.getZ(i));

                    }

                    if (itemSize >= 4)
                    {

                        newAttribute.setW(i, attribute.getW(i));

                    }

                }

                return newAttribute;

            }

            // deinterleaves all attributes on the geometry
            public static void deinterleaveGeometry(THREE.BufferGeometry geometry)
            {

                var attributes = geometry.attributes;
                // BR2-TODO: geometry.morphTargets a three.js-ben sincs (undefined) – itt null.
                Dictionary<string, THREE.BufferAttribute> morphTargets = null;
                var attrMap = new Dictionary<THREE.BufferAttribute, THREE.BufferAttribute>();

                foreach (var key in new List<string>(attributes.Keys))
                {

                    var attr = attributes[key];
                    if (attr.isInterleavedBufferAttribute)
                    {

                        if (!attrMap.has(attr))
                        {

                            attrMap.set(attr, deinterleaveAttribute(attr));

                        }

                        attributes[key] = attrMap.get(attr);

                    }

                }

                if (morphTargets != null)
                    foreach (var key in new List<string>(morphTargets.Keys))
                    {

                        var attr = morphTargets[key];
                        if (attr.isInterleavedBufferAttribute)
                        {

                            if (!attrMap.has(attr))
                            {

                                attrMap.set(attr, deinterleaveAttribute(attr));

                            }

                            morphTargets[key] = attrMap.get(attr);

                        }

                    }

            }

            /**
             * @param {BufferGeometry} geometry
             * @return {number}
             */
            public static double estimateBytesUsed(THREE.BufferGeometry geometry)
            {

                // Return the estimated memory used by this geometry in bytes
                // Calculate using itemSize, count, and BYTES_PER_ELEMENT to account
                // for InterleavedBufferAttributes.
                double mem = 0;
                foreach (var name in geometry.attributes.Keys)
                {

                    var attr = geometry.getAttribute(name);
                    mem += attr.count * attr.itemSize * _bpe(attr);

                }

                var indices = geometry.getIndex();
                mem += indices != null ? indices.count * indices.itemSize * _bpe(indices) : 0;
                return mem;

            }

            /**
             * @param {BufferGeometry} geometry
             * @param {number} tolerance
             * @return {BufferGeometry}
             */
            public static THREE.BufferGeometry mergeVertices(THREE.BufferGeometry geometry, double tolerance = 1e-4)
            {

                tolerance = JsMath.max(tolerance, Number.EPSILON);

                // Generate an index buffer if the geometry doesn't have one, or optimize it
                // if it's already available.
                var hashToIndex = new Dictionary<string, int>();
                var indices = geometry.getIndex();
                var positions = geometry.getAttribute("position");
                var vertexCount = indices != null ? indices.count : positions.count;

                // next value for triangle indices
                int nextIndex = 0;

                // attributes and new attribute arrays
                var attributeNames = new List<string>(geometry.attributes.Keys);
                var tmpAttributes = new Dictionary<string, THREE.BufferAttribute>();
                var tmpMorphAttributes = new Dictionary<string, List<THREE.BufferAttribute>>();
                var newIndices = new List<double>();
                var getters = _getters;
                var setters = _setters;

                // Initialize the arrays, allocating space conservatively. Extra
                // space will be trimmed in the last step.
                for (int i = 0, l = attributeNames.Count; i < l; i++)
                {

                    var name = attributeNames[i];
                    var attr = geometry.attributes[name];

                    tmpAttributes[name] = _sameKind(attr,
                        new float[attr.count * attr.itemSize],
                        attr.itemSize,
                        attr.normalized
                    );

                    var morphAttributes = _morph(geometry, name);
                    if (morphAttributes != null)
                    {

                        if (!tmpMorphAttributes.ContainsKey(name)) tmpMorphAttributes[name] = new List<THREE.BufferAttribute>();
                        var tmpList = tmpMorphAttributes[name];
                        morphAttributes.forEach((morphAttr, mi) =>
                        {

                            var array = new float[morphAttr.count * morphAttr.itemSize];
                            while (tmpList.Count <= mi) tmpList.Add(null);
                            tmpList[mi] = _sameKind(morphAttr, array, morphAttr.itemSize, morphAttr.normalized);

                        });

                    }

                }

                // convert the error tolerance to an amount of decimal places to truncate to
                var halfTolerance = tolerance * 0.5;
                var exponent = JsMath.log10(1 / tolerance);
                var hashMultiplier = JsMath.pow(10, exponent);
                var hashAdditive = halfTolerance * hashMultiplier;
                for (int i = 0; i < vertexCount; i++)
                {

                    int index = indices != null ? (int)indices.getX(i) : i;

                    // Generate a hash for the vertex attributes at the current index 'i'
                    var hash = "";
                    for (int j = 0, l = attributeNames.Count; j < l; j++)
                    {

                        var name = attributeNames[j];
                        var attribute = geometry.getAttribute(name);
                        var itemSize = attribute.itemSize;

                        for (int k = 0; k < itemSize; k++)
                        {

                            // double tilde truncates the decimal value
                            hash += Js.str(_i32(_get(attribute, getters[k], index) * hashMultiplier + hashAdditive)) + ",";

                        }

                    }

                    // Add another reference to the vertex if it's already
                    // used by another index
                    if (hashToIndex.ContainsKey(hash))
                    {

                        newIndices.push(hashToIndex[hash]);

                    }
                    else
                    {

                        // copy data to the new index in the temporary attributes
                        for (int j = 0, l = attributeNames.Count; j < l; j++)
                        {

                            var name = attributeNames[j];
                            var attribute = geometry.getAttribute(name);
                            var morphAttributes = _morph(geometry, name);
                            var itemSize = attribute.itemSize;
                            var newArray = tmpAttributes[name];
                            var newMorphArrays = tmpMorphAttributes.get(name);

                            for (int k = 0; k < itemSize; k++)
                            {

                                var getterFunc = getters[k];
                                var setterFunc = setters[k];
                                _set(newArray, setterFunc, nextIndex, _get(attribute, getterFunc, index));

                                if (morphAttributes != null)
                                {

                                    for (int m = 0, ml = morphAttributes.Count; m < ml; m++)
                                    {

                                        _set(newMorphArrays[m], setterFunc, nextIndex, _get(morphAttributes[m], getterFunc, index));

                                    }

                                }

                            }

                        }

                        hashToIndex[hash] = nextIndex;
                        newIndices.push(nextIndex);
                        nextIndex++;

                    }

                }

                // generate result BufferGeometry
                var result = geometry.clone();
                foreach (var name in geometry.attributes.Keys)
                {

                    var tmpAttribute = tmpAttributes[name];

                    result.setAttribute(name, _sameKind(tmpAttribute,
                        tmpAttribute.array.slice(0, nextIndex * tmpAttribute.itemSize).ToArray(),
                        tmpAttribute.itemSize,
                        tmpAttribute.normalized
                    ));

                    if (!tmpMorphAttributes.ContainsKey(name)) continue;

                    for (int j = 0; j < tmpMorphAttributes[name].Count; j++)
                    {

                        var tmpMorphAttribute = tmpMorphAttributes[name][j];

                        result.morphAttributes[name][j] = _sameKind(tmpMorphAttribute,
                            tmpMorphAttribute.array.slice(0, nextIndex * tmpMorphAttribute.itemSize).ToArray(),
                            tmpMorphAttribute.itemSize,
                            tmpMorphAttribute.normalized
                        );

                    }

                }

                // indices

                result.setIndex(newIndices);

                return result;

            }

            /**
             * @param {BufferGeometry} geometry
             * @param {number} drawMode
             * @return {BufferGeometry}
             */
            public static THREE.BufferGeometry toTrianglesDrawMode(THREE.BufferGeometry geometry, int drawMode)
            {

                if (drawMode == THREE.TrianglesDrawMode)
                {

                    console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
                    return geometry;

                }

                if (drawMode == THREE.TriangleFanDrawMode || drawMode == THREE.TriangleStripDrawMode)
                {

                    var index = geometry.getIndex();

                    // generate index if not present

                    if (index == null)
                    {

                        var indices = new List<int>();

                        var position = geometry.getAttribute("position");

                        if (position != null)
                        {

                            for (int i = 0; i < position.count; i++)
                            {

                                indices.push(i);

                            }

                            geometry.setIndex(indices);
                            index = geometry.getIndex();

                        }
                        else
                        {

                            console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
                            return geometry;

                        }

                    }

                    //

                    var numberOfTriangles = index.count - 2;
                    var newIndices = new List<double>();

                    if (drawMode == THREE.TriangleFanDrawMode)
                    {

                        // gl.TRIANGLE_FAN

                        for (int i = 1; i <= numberOfTriangles; i++)
                        {

                            newIndices.push(index.getX(0));
                            newIndices.push(index.getX(i));
                            newIndices.push(index.getX(i + 1));

                        }

                    }
                    else
                    {

                        // gl.TRIANGLE_STRIP

                        for (int i = 0; i < numberOfTriangles; i++)
                        {

                            if (i % 2 == 0)
                            {

                                newIndices.push(index.getX(i));
                                newIndices.push(index.getX(i + 1));
                                newIndices.push(index.getX(i + 2));

                            }
                            else
                            {

                                newIndices.push(index.getX(i + 2));
                                newIndices.push(index.getX(i + 1));
                                newIndices.push(index.getX(i));

                            }

                        }

                    }

                    if ((newIndices.Count / 3.0) != numberOfTriangles)
                    {

                        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");

                    }

                    // build final geometry

                    var newGeometry = geometry.clone();
                    newGeometry.setIndex(newIndices);
                    newGeometry.clearGroups();

                    return newGeometry;

                }
                else
                {

                    console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
                    return geometry;

                }

            }

            /// computeMorphedAttributes eredménye.
            public sealed class MorphedAttributes : JsObj
            {
                public THREE.BufferAttribute positionAttribute, normalAttribute, morphedPositionAttribute, morphedNormalAttribute;
            }

            /**
             * Calculates the morphed attributes of a morphed/skinned BufferGeometry.
             * Helpful for Raytracing or Decals.
             * @param {Mesh | Line | Points} object An instance of Mesh, Line or Points.
             * @return {Object} An Object with original position/normal attributes and morphed ones.
             */
            public static MorphedAttributes computeMorphedAttributes(THREE.Object3D @object)
            {

                var _vA = new THREE.Vector3();
                var _vB = new THREE.Vector3();
                var _vC = new THREE.Vector3();

                var _tempA = new THREE.Vector3();
                var _tempB = new THREE.Vector3();
                var _tempC = new THREE.Vector3();

                var _morphA = new THREE.Vector3();
                var _morphB = new THREE.Vector3();
                var _morphC = new THREE.Vector3();

                void _calculateMorphedAttributeData(
                    THREE.Object3D obj_,
                    THREE.BufferAttribute attribute,
                    List<THREE.BufferAttribute> morphAttribute,
                    bool morphTargetsRelative_,
                    int a_,
                    int b_,
                    int c_,
                    float[] modifiedAttributeArray
                )
                {

                    _vA.fromBufferAttribute(attribute, a_);
                    _vB.fromBufferAttribute(attribute, b_);
                    _vC.fromBufferAttribute(attribute, c_);

                    var morphInfluences = (obj_ as THREE.Mesh)?.morphTargetInfluences;

                    if (morphAttribute != null && morphInfluences != null)
                    {

                        _morphA.set(0, 0, 0);
                        _morphB.set(0, 0, 0);
                        _morphC.set(0, 0, 0);

                        for (int ii = 0, iil = morphAttribute.Count; ii < iil; ii++)
                        {

                            var influence = morphInfluences[ii];
                            var morph = morphAttribute[ii];

                            if (influence == 0) continue;

                            _tempA.fromBufferAttribute(morph, a_);
                            _tempB.fromBufferAttribute(morph, b_);
                            _tempC.fromBufferAttribute(morph, c_);

                            if (morphTargetsRelative_)
                            {

                                _morphA.addScaledVector(_tempA, influence);
                                _morphB.addScaledVector(_tempB, influence);
                                _morphC.addScaledVector(_tempC, influence);

                            }
                            else
                            {

                                _morphA.addScaledVector(_tempA.sub(_vA), influence);
                                _morphB.addScaledVector(_tempB.sub(_vB), influence);
                                _morphC.addScaledVector(_tempC.sub(_vC), influence);

                            }

                        }

                        _vA.add(_morphA);
                        _vB.add(_morphB);
                        _vC.add(_morphC);

                    }

                    if (obj_.isSkinnedMesh)
                    {

                        var sk = (THREE.SkinnedMesh)obj_;
                        sk.applyBoneTransform(a_, _vA);
                        sk.applyBoneTransform(b_, _vB);
                        sk.applyBoneTransform(c_, _vC);

                    }

                    modifiedAttributeArray[a_ * 3 + 0] = (float)_vA.x;
                    modifiedAttributeArray[a_ * 3 + 1] = (float)_vA.y;
                    modifiedAttributeArray[a_ * 3 + 2] = (float)_vA.z;
                    modifiedAttributeArray[b_ * 3 + 0] = (float)_vB.x;
                    modifiedAttributeArray[b_ * 3 + 1] = (float)_vB.y;
                    modifiedAttributeArray[b_ * 3 + 2] = (float)_vB.z;
                    modifiedAttributeArray[c_ * 3 + 0] = (float)_vC.x;
                    modifiedAttributeArray[c_ * 3 + 1] = (float)_vC.y;
                    modifiedAttributeArray[c_ * 3 + 2] = (float)_vC.z;

                }

                var geometry = @object.geometry;
                var material = @object.material;

                int a, b, c;
                var index = geometry.index;
                var positionAttribute = geometry.attributes.position;
                var morphPosition = _morph(geometry, "position");
                var morphTargetsRelative = geometry.morphTargetsRelative;
                var normalAttribute = geometry.attributes.normal;
                var morphNormal = _morph(geometry, "position");

                var groups = geometry.groups;
                var drawRange = geometry.drawRange;
                int i, j, il, jl;
                THREE.GeometryGroup group;
                int start, end;

                var modifiedPosition = new float[positionAttribute.count * positionAttribute.itemSize];
                var modifiedNormal = new float[normalAttribute.count * normalAttribute.itemSize];

                if (index != null)
                {

                    // indexed buffer geometry

                    if (JsArray.isArray(material))
                    {

                        for (i = 0, il = groups.Count; i < il; i++)
                        {

                            group = groups[i];

                            start = (int)JsMath.max(group.start, drawRange.start);
                            end = (int)JsMath.min(((double)group.start + group.count), ((double)drawRange.start + drawRange.count));

                            for (j = start, jl = end; j < jl; j += 3)
                            {

                                a = (int)index.getX(j);
                                b = (int)index.getX(j + 1);
                                c = (int)index.getX(j + 2);

                                _calculateMorphedAttributeData(
                                    @object,
                                    positionAttribute,
                                    morphPosition,
                                    morphTargetsRelative,
                                    a, b, c,
                                    modifiedPosition
                                );

                                _calculateMorphedAttributeData(
                                    @object,
                                    normalAttribute,
                                    morphNormal,
                                    morphTargetsRelative,
                                    a, b, c,
                                    modifiedNormal
                                );

                            }

                        }

                    }
                    else
                    {

                        start = (int)JsMath.max(0, drawRange.start);
                        end = (int)JsMath.min(index.count, ((double)drawRange.start + drawRange.count));

                        for (i = start, il = end; i < il; i += 3)
                        {

                            a = (int)index.getX(i);
                            b = (int)index.getX(i + 1);
                            c = (int)index.getX(i + 2);

                            _calculateMorphedAttributeData(
                                @object,
                                positionAttribute,
                                morphPosition,
                                morphTargetsRelative,
                                a, b, c,
                                modifiedPosition
                            );

                            _calculateMorphedAttributeData(
                                @object,
                                normalAttribute,
                                morphNormal,
                                morphTargetsRelative,
                                a, b, c,
                                modifiedNormal
                            );

                        }

                    }

                }
                else
                {

                    // non-indexed buffer geometry

                    if (JsArray.isArray(material))
                    {

                        for (i = 0, il = groups.Count; i < il; i++)
                        {

                            group = groups[i];

                            start = (int)JsMath.max(group.start, drawRange.start);
                            end = (int)JsMath.min(((double)group.start + group.count), ((double)drawRange.start + drawRange.count));

                            for (j = start, jl = end; j < jl; j += 3)
                            {

                                a = j;
                                b = j + 1;
                                c = j + 2;

                                _calculateMorphedAttributeData(
                                    @object,
                                    positionAttribute,
                                    morphPosition,
                                    morphTargetsRelative,
                                    a, b, c,
                                    modifiedPosition
                                );

                                _calculateMorphedAttributeData(
                                    @object,
                                    normalAttribute,
                                    morphNormal,
                                    morphTargetsRelative,
                                    a, b, c,
                                    modifiedNormal
                                );

                            }

                        }

                    }
                    else
                    {

                        start = (int)JsMath.max(0, drawRange.start);
                        end = (int)JsMath.min(positionAttribute.count, ((double)drawRange.start + drawRange.count));

                        for (i = start, il = end; i < il; i += 3)
                        {

                            a = i;
                            b = i + 1;
                            c = i + 2;

                            _calculateMorphedAttributeData(
                                @object,
                                positionAttribute,
                                morphPosition,
                                morphTargetsRelative,
                                a, b, c,
                                modifiedPosition
                            );

                            _calculateMorphedAttributeData(
                                @object,
                                normalAttribute,
                                morphNormal,
                                morphTargetsRelative,
                                a, b, c,
                                modifiedNormal
                            );

                        }

                    }

                }

                var morphedPositionAttribute = new THREE.Float32BufferAttribute(modifiedPosition, 3);
                var morphedNormalAttribute = new THREE.Float32BufferAttribute(modifiedNormal, 3);

                return new MorphedAttributes
                {

                    positionAttribute = positionAttribute,
                    normalAttribute = normalAttribute,
                    morphedPositionAttribute = morphedPositionAttribute,
                    morphedNormalAttribute = morphedNormalAttribute

                };

            }

            public static THREE.BufferGeometry mergeGroups(THREE.BufferGeometry geometry)
            {

                if (geometry.groups.Count == 0)
                {

                    console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge.");
                    return geometry;

                }

                var groups = geometry.groups;

                // sort groups by material index

                groups = groups.sort((a, b) =>
                {

                    if (a.materialIndex != b.materialIndex) return a.materialIndex - b.materialIndex;

                    return a.start - b.start;

                });

                // create index for non-indexed geometries

                if (geometry.getIndex() == null)
                {

                    var positionAttribute = geometry.getAttribute("position");
                    var indices = new List<int>();

                    for (int i = 0; i < positionAttribute.count; i += 3)
                    {

                        indices.push(i, i + 1, i + 2);

                    }

                    geometry.setIndex(indices);

                }

                // sort index

                var index = geometry.getIndex();

                var newIndices = new List<double>();

                for (int i = 0; i < groups.Count; i++)
                {

                    var group = groups[i];

                    var groupStart = group.start;
                    var groupLength = groupStart + group.count;

                    for (int j = groupStart; j < groupLength; j++)
                    {

                        newIndices.push(index.getX(j));

                    }

                }

                geometry.dispose(); // Required to force buffer recreation
                geometry.setIndex(newIndices);

                // update groups indices

                int start = 0;

                for (int i = 0; i < groups.Count; i++)
                {

                    var group = groups[i];

                    group.start = start;
                    start += group.count;

                }

                // merge groups

                var currentGroup = groups[0];

                // geometry.groups = [ currentGroup ]; – BR2-TODO: a rétegben a groups csak olvasható lista, ezért
                // a régi tartalom másolatán megyünk végig, és a meglévő listát töltjük újra.
                groups = new List<THREE.GeometryGroup>(groups);
                geometry.groups.Clear();
                geometry.groups.Add(currentGroup);

                for (int i = 1; i < groups.Count; i++)
                {

                    var group = groups[i];

                    if (currentGroup.materialIndex == group.materialIndex)
                    {

                        currentGroup.count += group.count;

                    }
                    else
                    {

                        currentGroup = group;
                        geometry.groups.push(currentGroup);

                    }

                }

                return geometry;

            }


            /**
             * Modifies the supplied geometry if it is non-indexed, otherwise creates a new,
             * non-indexed geometry. Returns the geometry with smooth normals everywhere except
             * faces that meet at an angle greater than the crease angle.
             *
             * @param {BufferGeometry} geometry
             * @param {number} [creaseAngle]
             * @return {BufferGeometry}
             */
            public static THREE.BufferGeometry toCreasedNormals(THREE.BufferGeometry geometry, double creaseAngle = System.Math.PI / 3 /* 60 degrees */ )
            {

                var creaseDot = JsMath.cos(creaseAngle);
                var hashMultiplier = (1 + 1e-10) * 1e2;

                // reusable vectors
                var verts = new List<THREE.Vector3> { new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3() };
                var tempVec1 = new THREE.Vector3();
                var tempVec2 = new THREE.Vector3();
                var tempNorm = new THREE.Vector3();
                var tempNorm2 = new THREE.Vector3();

                // hashes a vector
                string hashVertex(THREE.Vector3 v)
                {

                    var x = _i32(v.x * hashMultiplier);
                    var y = _i32(v.y * hashMultiplier);
                    var z = _i32(v.z * hashMultiplier);
                    return Js.str(x) + "," + Js.str(y) + "," + Js.str(z);

                }

                // BufferGeometry.toNonIndexed() warns if the geometry is non-indexed
                // and returns the original geometry
                var resultGeometry = geometry.index != null ? geometry.toNonIndexed() : geometry;
                var posAttr = resultGeometry.attributes.position;
                var vertexMap = new Dictionary<string, List<THREE.Vector3>>();

                // find all the normals shared by commonly located vertices
                for (double i = 0, l = posAttr.count / 3.0; i < l; i++)
                {

                    int i3 = (int)(3 * i);
                    var a = verts[0].fromBufferAttribute(posAttr, i3 + 0);
                    var b = verts[1].fromBufferAttribute(posAttr, i3 + 1);
                    var c = verts[2].fromBufferAttribute(posAttr, i3 + 2);

                    tempVec1.subVectors(c, b);
                    tempVec2.subVectors(a, b);

                    // add the normal to the map for all vertices
                    var normal = new THREE.Vector3().crossVectors(tempVec1, tempVec2).normalize();
                    for (int n = 0; n < 3; n++)
                    {

                        var vert = verts[n];
                        var hash = hashVertex(vert);
                        if (!vertexMap.ContainsKey(hash))
                        {

                            vertexMap[hash] = new List<THREE.Vector3>();

                        }

                        vertexMap[hash].push(normal);

                    }

                }

                // average normals from all vertices that share a common location if they are within the
                // provided crease threshold
                var normalArray = new float[posAttr.count * 3];
                var normAttr = new THREE.BufferAttribute(normalArray, 3, false);
                for (double i = 0, l = posAttr.count / 3.0; i < l; i++)
                {

                    // get the face normal for this vertex
                    int i3 = (int)(3 * i);
                    var a = verts[0].fromBufferAttribute(posAttr, i3 + 0);
                    var b = verts[1].fromBufferAttribute(posAttr, i3 + 1);
                    var c = verts[2].fromBufferAttribute(posAttr, i3 + 2);

                    tempVec1.subVectors(c, b);
                    tempVec2.subVectors(a, b);

                    tempNorm.crossVectors(tempVec1, tempVec2).normalize();

                    // average all normals that meet the threshold and set the normal value
                    for (int n = 0; n < 3; n++)
                    {

                        var vert = verts[n];
                        var hash = hashVertex(vert);
                        var otherNormals = vertexMap[hash];
                        tempNorm2.set(0, 0, 0);

                        for (int k = 0, lk = otherNormals.Count; k < lk; k++)
                        {

                            var otherNorm = otherNormals[k];
                            if (tempNorm.dot(otherNorm) > creaseDot)
                            {

                                tempNorm2.add(otherNorm);

                            }

                        }

                        tempNorm2.normalize();
                        normAttr.setXYZ(i3 + n, tempNorm2.x, tempNorm2.y, tempNorm2.z);

                    }

                }

                resultGeometry.setAttribute("normal", normAttr);
                return resultGeometry;

            }

            // return { computeMikkTSpaceTangents, computeMorphedAttributes, deepCloneAttribute, deinterleaveAttribute, deinterleaveGeometry, estimateBytesUsed, interleaveAttributes, mergeAttributes, mergeGeometries, mergeGroups, mergeVertices, toCreasedNormals, toTrianglesDrawMode };
        }

        // ==================================================================================================
        // const WINDM = (() => { … })();
        // ==================================================================================================
        public static class WINDM
        {

            /* ==========================================================================
               wind.js – közös szél: haj és ruha mozgatása a vertex shaderben
               A szél világkoordinátában fúj; erősség, irány és széllökések állíthatók.
               ========================================================================== */

            /// A WIND objektum alakja.
            public sealed class WindState : JsObj
            {
                public THREE.Uniforms uniforms;
                public double strength;
                public void update(double dt, double t)
                {
                    var u = this.uniforms;
                    u["uTime"].value = t;
                    // lassú, természetes széllökések
                    var g = JsMath.max(0, JsMath.sin(t * .37) * .6 + JsMath.sin(t * .91 + 1.3) * .3 + JsMath.sin(t * 2.3) * .1);
                    u["uGust"].value = g;
                    u["uWindStr"].value = this.strength;
                    // az irány is lassan vándorol
                    var a = JsMath.sin(t * .11) * .35;
                    u["uWindDir"].v3.set(JsMath.cos(a), 0, JsMath.sin(a) * .6 + .25).normalize();
                }
            }

            public static readonly WindState WIND = new WindState
            {
                uniforms = new THREE.Uniforms
                {
                    ["uTime"] = new THREE.Uniform(0),
                    ["uWindDir"] = new THREE.Uniform((object)new THREE.Vector3(1, 0, .35).normalize()),
                    ["uWindStr"] = new THREE.Uniform(.45),   // 0 = szélcsend, 1 = erős szél
                    ["uGust"] = new THREE.Uniform(0)
                },
                strength = .45
            };

            /* Közös GLSL zajfüggvény (olcsó, sima) */
            public static readonly string NOISE = /* glsl */@"
  float hsh(float n){ return fract(sin(n)*43758.5453123); }
  float vnoise(vec3 x){
    vec3 p=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
    float n=p.x+p.y*57.0+113.0*p.z;
    return mix(mix(mix(hsh(n+0.0),hsh(n+1.0),f.x),mix(hsh(n+57.0),hsh(n+58.0),f.x),f.y),
               mix(mix(hsh(n+113.0),hsh(n+114.0),f.x),mix(hsh(n+170.0),hsh(n+171.0),f.x),f.y),f.z);
  }";

            /**
             * Szél hozzáadása egy anyaghoz.
             * kind: 'hair'  – aT attribútum (0 = gyökér, 1 = vég), aPhase (tincsenként), aLen (tincs hossza)
             *       'cloth' – aSway attribútum (0 = rögzített, 1 = szabad szél)
             * opts.amp: szorzó (pl. rövid haj kevesebbet mozog)
             */
            public static THREE.Material windify(THREE.Material material, string kind = "hair", JsObj opts = null)
            {
                if (opts == null) opts = new JsObj();
                var amp = opts["amp"] != null ? opts.num("amp") : 1;
                // BR2-TODO: a GLSL-patch nem fut; a látványt a kézzel átírt „BR2/05bz/Wind” URP shader adja
                // (uKind: 0 = haj, 1 = ruha; aT/aPhase/aLen ill. aSway a TEXCOORD1 csatornán).
                // BR2-TODO: a MeshPhysical sheen/clearcoat a shaderben nincs meg.
                material.unityShader = "BR2/05bz/Wind";
                material.onBeforeCompile = (sh) =>
                {
                    foreach (var kv in WIND.uniforms) sh.uniforms[kv.Key] = kv.Value;
                    sh.uniforms["uAmp"] = new THREE.Uniform(amp);
                    sh.uniforms["uKind"] = new THREE.Uniform(kind == "hair" ? 0 : 1); // BR2-TODO: csak a Unity-shaderhez
                    if (material.userData == null) material.userData = new JsObj();
                    material.userData["shader"] = sh;
                    var attrs = kind == "hair" ? "attribute float aT; attribute float aPhase; attribute float aLen;" : "attribute float aSway;";
                    sh.vertexShader = sh.vertexShader.replace("#include <common>", @"#include <common>
      uniform float uTime; uniform vec3 uWindDir; uniform float uWindStr; uniform float uGust; uniform float uAmp;
      " + attrs + @"
      " + NOISE);
                    var disp = kind == "hair" ? /* glsl */@"
        float w = aT*aT*(0.6+0.4*aT);
        float spd = 1.6 + 2.2*uWindStr;
        vec3 wp0 = (modelMatrix*vec4(transformed,1.0)).xyz;
        float n1 = vnoise(vec3(wp0.x*3.0 - uTime*spd, wp0.y*2.0, aPhase*7.0 + uTime*0.7));
        float n2 = vnoise(vec3(aPhase*13.0, uTime*(2.4+uWindStr*3.0), aT*3.0));
        float flutter = (n2-0.5)*2.0;
        float gust = 0.55 + 0.9*uGust;
        vec3 side = normalize(cross(uWindDir, vec3(0.0,1.0,0.0)) + 1e-4);
        vec3 d = uWindDir * (uWindStr*gust*(0.55+0.6*n1)) + side*flutter*(0.18+0.5*uWindStr) + vec3(0.0, flutter*0.12*uWindStr + 0.08*uWindStr*gust, 0.0);
        d += vec3(sin(uTime*1.3+aPhase*6.28), 0.0, cos(uTime*1.1+aPhase*5.0))*0.05;
        vec3 worldDisp = d * w * min(aLen, 0.5) * 0.16 * uAmp;"
                      : /* glsl */@"
        float w = aSway*aSway;
        vec3 wp0 = (modelMatrix*vec4(transformed,1.0)).xyz;
        float n1 = vnoise(vec3(wp0.x*4.0 - uTime*(1.2+uWindStr*2.0), wp0.y*3.0, wp0.z*4.0 + uTime*0.6));
        float n2 = vnoise(vec3(wp0.x*9.0, wp0.y*7.0 - uTime*3.0, wp0.z*9.0));
        float gust = 0.5 + 0.9*uGust;
        vec3 worldDisp = (uWindDir*(uWindStr*gust*(0.35+0.65*n1)) + vec3(0.0,(n2-0.5)*0.25*uWindStr,0.0) + normalize(cross(uWindDir,vec3(0,1,0))+1e-4)*(n2-0.5)*0.35*uWindStr) * w * 0.09 * uAmp;";
                    sh.vertexShader = sh.vertexShader.replace("#include <project_vertex>", @"
      " + disp + @"
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 wpos = modelMatrix * mvPosition;
      wpos.xyz += worldDisp;
      mvPosition = viewMatrix * wpos;
      gl_Position = projectionMatrix * mvPosition;");
                };
                material.customProgramCacheKey = () => "wind-" + kind + "-" + Js.str(amp);
                return material;
            }

            /* Árnyékhoz ugyanaz az elmozdulás (különben az árnyék nem lobogna) */
            public static THREE.Material windDepth(string kind, double amp = 1)
            {
                var m = new THREE.MeshDepthMaterial(new THREE.MatParams { depthPacking = THREE.RGBADepthPacking });
                windify(m, kind, JsObj.of("amp", amp));
                return m;
            }

            // return { WIND, windDepth, windify };
        }

        // ==================================================================================================
        // const HAIRM = (() => { … })();
        // ==================================================================================================
        public static class HAIRM
        {
            // const { mergeGeometries } = BGU;
            static THREE.BufferGeometry mergeGeometries(IList<THREE.BufferGeometry> g) => BGU.mergeGeometries(g);
            // const { windify, windDepth } = WINDM;
            static THREE.Material windify(THREE.Material m, string kind, JsObj opts) => WINDM.windify(m, kind, opts);
            static THREE.Material windDepth(string kind, double amp = 1) => WINDM.windDepth(kind, amp);
            /* ==========================================================================
               hair.js – tincsekből épülő haj (több száz elvékonyodó tincs, egy rajzolási
               hívásba összefűzve), amelyet a szél shaderben mozgat.
               ========================================================================== */



            // const { lerp, clamp } = THREE.MathUtils;
            static double lerp(double x, double y, double t) => THREE.MathUtils.lerp(x, y, t);
            static double clamp(double v, double a, double b) => THREE.MathUtils.clamp(v, a, b);

            /// lockGeometry beállításai (JS: { segs, radial, phase, tip, flat, still }).
            public sealed class LockOpts : JsObj
            {
                public double? segs, radial, phase, tip, flat;
                public bool still;
                /// { phase: R(), ...o } – a nem-null mezők felülírnak.
                public LockOpts with(LockOpts o)
                {
                    if (o == null) return this;
                    if (o.segs != null) segs = o.segs;
                    if (o.radial != null) radial = o.radial;
                    if (o.phase != null) phase = o.phase;
                    if (o.tip != null) tip = o.tip;
                    if (o.flat != null) flat = o.flat;
                    if (o.still) still = o.still;
                    return this;
                }
            }

            /// grow beállításai.
            public sealed class GrowOpts : JsObj
            {
                public double steps, len;
                public double? @out, lift, gravity, gravCurve, towardK, wave, wph, waveAmp, curl, thick, below, backZ;
                public THREE.Vector3 toward;
                public bool? noFace;
            }

            /// buildHair beállításai (JS: opts).
            public sealed class HairOpts : JsObj
            {
                public double? seed, count, amp;
                public double[] sc;
                public string tieColor;
            }

            static uint _u32(double v)
            {
                if (double.IsNaN(v) || double.IsInfinity(v)) return 0;
                double t = System.Math.Truncate(v) % 4294967296.0;
                if (t < 0) t += 4294967296.0;
                return (uint)t;
            }

            /* determinisztikus véletlen, hogy minden betöltéskor ugyanolyan legyen a frizura */
            public static Func<double> rng(double seed)
            {
                uint s = _u32(seed); if (s == 0) s = 1;
                return () =>
                {
                    int x1 = JsMath.imul(unchecked((int)(s ^ (s >> 15))), unchecked((int)2246822507u));
                    int x2 = JsMath.imul(unchecked((int)(s ^ (s >> 13))), unchecked((int)3266489909u));
                    s = unchecked((uint)(x1 ^ x2));
                    return s / 4294967296.0;
                };
            }

            /**
             * Egy tincs geometriája egy pontsorból: elvékonyodó, enyhén lapított cső.
             * pts: Vector3[], w0: tövi szélesség, flat: lapítás (1 = kerek), taper: a vég vékonysága
             */
            public static THREE.BufferGeometry lockGeometry(List<THREE.Vector3> pts, double w0, LockOpts opts = null)
            {
                if (opts == null) opts = new LockOpts();
                var curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
                var segs = opts.segs ?? JsMath.max(6, JsMath.min(18, JsMath.round(pts.Count * 2.2)));
                var radial = opts.radial ?? 5;
                var g = new THREE.TubeGeometry(curve, segs, 1, radial, false);
                var pos = g.attributes.position; var n = pos.count;
                var aT = new float[n]; var aPhase = new float[n]; var aLen = new float[n];
                var len = curve.getLength();
                var phase = opts.phase ?? JsMath.random();
                var frames = curve.computeFrenetFrames(segs, false);
                double tipW = opts.tip ?? .12, flat = opts.flat ?? .55;
                for (int i = 0; i <= segs; i++)
                {
                    double t = i / segs; var P = curve.getPointAt(t);
                    var taper = (1 - t) * (1 - tipW) + tipW;
                    var wt = w0 * taper * (t < .08 ? .75 + t * 3 : 1);
                    for (int j = 0; j <= radial; j++)
                    {
                        int k = (int)(i * (radial + 1) + j);
                        var a = j / radial * JsMath.PI * 2;
                        THREE.Vector3 N = frames.normals[i], B = frames.binormals[i];
                        double x = JsMath.cos(a) * wt, y = JsMath.sin(a) * wt * flat;
                        pos.setXYZ(k, P.x + N.x * x + B.x * y, P.y + N.y * x + B.y * y, P.z + N.z * x + B.z * y);
                        aT[k] = (float)(opts.still ? .04 : t); aPhase[k] = (float)phase; aLen[k] = (float)len;
                    }
                }
                g.computeVertexNormals();
                g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
                g.setAttribute("aPhase", new THREE.BufferAttribute(aPhase, 1));
                g.setAttribute("aLen", new THREE.BufferAttribute(aLen, 1));
                g.deleteAttribute("uv");
                return g;
            }

            /* Pont a fejre illesztett ellipszoid felszínén (θ: a fejtetőtől mért szög, φ: elölről körbe) */
            public static THREE.Vector3 scalp(double H, double th, double ph, double[] sc, double k = 1)
            {
                return new THREE.Vector3(JsMath.sin(th) * JsMath.sin(ph) * H * sc[0] * k, JsMath.cos(th) * H * sc[1] * k, JsMath.sin(th) * JsMath.cos(ph) * H * sc[2] * k);
            }

            /* Tincs „növesztése”: a fejbőrről indul, a koponyát követve hullik lefelé */
            public static List<THREE.Vector3> grow(double H, double[] sc, THREE.Vector3 root, THREE.Vector3 dir0, GrowOpts o, Func<double> R)
            {
                var pts = new List<THREE.Vector3> { root.clone().multiplyScalar(.965) };
                THREE.Vector3 p = root.clone(), dir = dir0.clone().normalize();
                double steps = o.steps, step = o.len / steps, @out = o.@out ?? 1.05;
                pts.push(p.clone().addScaledVector(root.clone().normalize(), H * (o.lift ?? .04)));
                p = pts[1].clone();
                for (int i = 0; i < steps; i++)
                {
                    var t = i / steps;
                    dir.y -= (o.gravity ?? .35) * step / H * (Js.truthy(o.gravCurve) ? JsMath.pow(t, o.gravCurve.Value) : 1);
                    if (o.toward != null) dir.addScaledVector(o.toward.clone().sub(p).normalize(), o.towardK ?? .5);
                    if (Js.truthy(o.wave)) { var w = JsMath.sin(t * JsMath.PI * o.wave.Value + (o.wph ?? 0)) * (o.waveAmp ?? .5); var side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize(); dir.addScaledVector(side, w * .35); }
                    if (Js.truthy(o.curl)) { dir.x += (R() - .5) * o.curl.Value; dir.z += (R() - .5) * o.curl.Value; dir.y += (R() - .5) * o.curl.Value * .5; }
                    dir.normalize();
                    p = p.clone().addScaledVector(dir, step);
                    // ne menjen a fejbe: a fej ellipszoidjából kitoljuk
                    var q = new THREE.Vector3(p.x / sc[0], p.y / sc[1], p.z / sc[2]);
                    var lim = H * (@out + (o.thick ?? .03) * t);
                    if (q.length() < lim && p.y > -H * (o.below ?? .35)) { q.setLength(lim); p.set(q.x * sc[0], q.y * sc[1], q.z * sc[2]); }
                    // arc elé ne lógjon: ha az arc felé tartana, oldalra kormányozzuk (törés nélkül)
                    if (o.noFace != false && p.z > H * .2 && p.y < H * .45 && JsMath.abs(p.x) < H * .95)
                    {
                        var sx = JsMath.sign(or_(p.x, or_(root.x, 1.0)));
                        var prev = pts[pts.Count - 1];
                        dir.x += sx * .55; dir.z -= .35; dir.normalize();
                        p = prev.clone().addScaledVector(dir, step);
                    }
                    if (o.backZ != null && p.y < -H * .5 && p.z > o.backZ.Value) p.z = o.backZ.Value;
                    pts.push(p);
                }
                return pts;
            }

            /**
             * Frizura felépítése. Visszaad egy Group-ot (alapsapka + tincsek egy hálóban).
             * style: 'hosszu-hullamos' | 'rovid-kocos' | 'copfos' | 'konty' | 'oldalt-ritkas' | 'antik-hosszu' | 'fursi'
             */
            public static THREE.Group buildHair(string style, double H, object color, HairOpts opts = null)
            {
                if (opts == null) opts = new HairOpts();
                var R = rng(opts.seed ?? 7);
                var sc = opts.sc ?? new double[] { 1, 1.06, .98 };
                var group = new THREE.Group();
                var col = new THREE.Color().set(color);
                var geos = new List<THREE.BufferGeometry>();
                var capMat = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = col.clone().multiplyScalar(.82), roughness = .7, sheen = .6, sheenColor = col.clone().lerp(new THREE.Color("#fff"), .3) });
                var hairMat = windify(new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = col, roughness = .42, metalness = 0, clearcoat = .25, clearcoatRoughness = .55, sheen = 1, sheenRoughness = .45, sheenColor = col.clone().lerp(new THREE.Color("#fff8e8"), .5), side = THREE.DoubleSide }), "hair", JsObj.of("amp", opts.amp ?? 1));
                if (group.userData == null) group.userData = new JsObj();
                // sapka: a fejbőrt fedő réteg, hajvonal szerint kivágva (elöl magasabb homlok, hátul a tarkóig)
                THREE.Mesh cap(double thetaMax, double front = .32, double k = 1.0, double? back = null)
                {
                    var g = new THREE.SphereGeometry(H * k * 1.012, 64, 40);
                    var p = g.attributes.position; var keep = new List<bool>();
                    double lim(double ph) { var c = JsMath.cos(ph); return c > 0 ? lerp(thetaMax, front, JsMath.pow(c, 1.5)) : lerp(thetaMax, back ?? thetaMax + .1, -c); }
                    for (int i = 0; i < p.count; i++) { double x = p.getX(i), y = p.getY(i), z = p.getZ(i); double th = JsMath.acos(clamp(y / (H * k * 1.012), -1, 1)), ph = JsMath.atan2(x, z); keep.push(th < lim(ph)); p.setXYZ(i, x * sc[0], y * sc[1], z * sc[2]); }
                    var idx = g.index.array; var ni = new List<double>(); for (int i = 0; i < idx.Length; i += 3) if (keep[(int)idx[i]] && keep[(int)idx[i + 1]] && keep[(int)idx[i + 2]]) ni.push(idx[i], idx[i + 1], idx[i + 2]);
                    g.setIndex(ni); g.computeVertexNormals();
                    var m = new THREE.Mesh(g, capMat); m.receiveShadow = true; group.add(m); return m;
                }
                void add(List<THREE.Vector3> pts, double w, LockOpts o = null) => geos.push(lockGeometry(pts, w, new LockOpts { phase = R() }.with(o)));
                double hairline(double ph) => .32 + .18 * JsMath.pow(JsMath.cos(ph / 2), 2); // elöl alacsonyabb homlok-vonal: θ nagyobb oldalt

                if (style == "hosszu-hullamos" || style == "antik-hosszu")
                {
                    var antik = style == "antik-hosszu";
                    cap(JsMath.PI * .58, JsMath.PI * .26, 1, JsMath.PI * .66);
                    var N = opts.count ?? 230;
                    for (int i = 0; i < N; i++)
                    {
                        var ph = (R() * 2 - 1) * JsMath.PI;
                        var front = JsMath.abs(ph) < .9;
                        var th = front ? .1 + R() * .42 : .08 + R() * (JsMath.PI * .5);
                        var root = scalp(H, th, ph, sc);
                        // választék: középen (antik) vagy oldalt
                        var part = antik ? 0 : .22;
                        var sideSign = or_(JsMath.sign(JsMath.sin(ph) - part * .3), 1.0);
                        var nrm = root.clone().normalize();
                        var dir = new THREE.Vector3(0, -1, 0).addScaledVector(nrm, nrm.y).normalize();   // lefelé a fejbőr mentén
                        dir.addScaledVector(new THREE.Vector3(JsMath.sin(ph), 0, -.4), .25).addScaledVector(new THREE.Vector3(sideSign, 0, 0), front ? .35 : .05).normalize();
                        var L = H * (antik ? 2.6 : 2.2) * (.75 + R() * .4) * (front ? .9 : 1);
                        var pts = grow(H, sc, root, dir, new GrowOpts { len = L, steps = 10, gravity = 1.6, gravCurve = .3, wave = antik ? 2.2 : 3.2, wph = R() * 6, waveAmp = antik ? .18 : .28, curl = .04, @out = 1.035, thick = .1, below = .45, backZ = -H * .05 }, R);
                        add(pts, H * (.065 + R() * .035), new LockOpts { tip = .15, segs = 14, flat = .5, radial = 5 });
                    }
                    // térfogat-héj: a tincsek mögötti sűrű hajtömeg (szélben enyhén mozog)
                    {
                        var prof = antik ? new List<double[]> { new double[] { 0, -H * 2.1 }, new double[] { H * .55, -H * 2.0 }, new double[] { H * .95, -H * 1.4 }, new double[] { H * 1.08, -H * .6 }, new double[] { H * 1.1, 0 }, new double[] { H * .95, H * .5 }, new double[] { 0, H * .8 } }
                                         : new List<double[]> { new double[] { 0, -H * 1.75 }, new double[] { H * .6, -H * 1.7 }, new double[] { H * 1.0, -H * 1.15 }, new double[] { H * 1.1, -H * .5 }, new double[] { H * 1.1, 0 }, new double[] { H * .95, H * .5 }, new double[] { 0, H * .8 } };
                        var g = new THREE.LatheGeometry(prof.map(p_ => new THREE.Vector2(p_[0], p_[1])), 48, JsMath.PI * .62, JsMath.PI * .76);
                        var p = g.attributes.position; var aT = new float[p.count]; var aP = new float[p.count]; var aL = new float[p.count];
                        for (int i = 0; i < p.count; i++) { var y = p.getY(i); p.setXYZ(i, p.getX(i) * sc[0], y, p.getZ(i) * .85 - H * .12); aT[i] = (float)THREE.MathUtils.clamp(-y / (H * 2), 0, 1); aP[i] = .5f; aL[i] = (float)(H * 2); }
                        g.setAttribute("aT", new THREE.BufferAttribute(aT, 1)); g.setAttribute("aPhase", new THREE.BufferAttribute(aP, 1)); g.setAttribute("aLen", new THREE.BufferAttribute(aL, 1));
                        g.deleteAttribute("uv"); g.computeVertexNormals(); geos.push(g);
                    }
                    // arcot keretező tincsek
                    foreach (var s in new double[] { -1, 1 }) for (int i = 0; i < 9; i++)
                        {
                            double ph = s * (.75 + R() * .5), th = .38 + R() * .2;
                            var pts = grow(H, sc, scalp(H, th, ph, sc), new THREE.Vector3(s * .25, -1, .25), new GrowOpts { len = H * (1.5 + R() * .5), steps = 9, gravity = .5, wave = 3, wph = R() * 6, waveAmp = .5, noFace = true, @out = 1.05, thick = .04, below = .2 }, R);
                            add(pts, H * .085, new LockOpts { tip = .15, flat = .35 });
                        }
                    // oldalra fésült frufru (nem antik)
                    if (!antik) for (int i = 0; i < 26; i++)
                        {
                            double ph = -.6 + R() * 1.1, th = .05 + R() * .25;
                            THREE.Vector3 rt = scalp(H, th, ph, sc), nn = rt.clone().normalize();
                            var d0 = new THREE.Vector3(1, -.35, .2).addScaledVector(nn, -nn.dot(new THREE.Vector3(1, -.35, .2))).normalize();
                            var pts = grow(H, sc, rt, d0, new GrowOpts { len = H * (.9 + R() * .4), steps = 8, gravity = .5, wave = 1.2, waveAmp = .2, @out = 1.04, thick = .02, lift = .015 }, R);
                            add(pts, H * .075, new LockOpts { tip = .25, flat = .4 });
                        }
                }
                else if (style == "rovid-kocos")
                { // apa: rövid, kócos
                    cap(JsMath.PI * .5, JsMath.PI * .24, .995, JsMath.PI * .62);
                    var N = opts.count ?? 360;
                    for (int i = 0; i < N; i++)
                    {
                        var ph = (R() * 2 - 1) * JsMath.PI;
                        var front = JsMath.abs(ph) < 1.0;
                        var th = R() * (front ? .5 : (JsMath.abs(ph) < 2 ? 1.25 : 1.45));
                        if (front && th > hairline(ph) + .12) continue;
                        var root = scalp(H, th, ph, sc);
                        var n = root.clone().normalize();
                        var flow = new THREE.Vector3(.35, .05, front ? .55 : -.6);
                        var fl = flow.clone().addScaledVector(n, -n.dot(flow)).normalize();
                        var dir = n.clone().multiplyScalar(.35).add(fl).add(new THREE.Vector3(R() - .5, R() * .2, R() - .5).multiplyScalar(.35));
                        var pts = grow(H, sc, root, dir, new GrowOpts { len = H * (.3 + R() * .2) * (th > 1 ? .6 : 1), steps = 5, gravity = .6, curl = .25, @out = 1.03, thick = .06, lift = .015 }, R);
                        add(pts, H * (.06 + R() * .03), new LockOpts { tip = .2, segs = 7, radial = 4, flat = .5 });
                    }
                }
                else if (style == "copfos")
                { // gyerek: copfok
                    cap(JsMath.PI * .54, JsMath.PI * .27, 1, JsMath.PI * .62);
                    var ties = new List<double> { -1, 1 }.map(s => new THREE.Vector3(s * H * 1.0, H * .22, -H * .18));
                    var N = opts.count ?? 200;
                    for (int i = 0; i < N; i++)
                    {
                        double ph = (R() * 2 - 1) * JsMath.PI, th = .08 + R() * 1.25;
                        if (JsMath.abs(ph) < .95 && th > .48) continue;
                        var s = JsMath.sin(ph) >= 0 ? 1 : -1;
                        var root = scalp(H, th, ph, sc);
                        var pts = grow(H, sc, root, ties[s > 0 ? 1 : 0].clone().sub(root), new GrowOpts { len = root.distanceTo(ties[s > 0 ? 1 : 0]) * 1.05, steps = 6, gravity = .02, toward = ties[s > 0 ? 1 : 0], towardK = .7, @out = 1.035, thick = .015 }, R);
                        add(pts, H * .05, new LockOpts { tip = .5, segs = 8, radial = 4 });
                    }
                    // frufru
                    for (int i = 0; i < 34; i++)
                    {
                        double ph = -.8 + R() * 1.6, th = .3 + R() * .18;
                        var pts = grow(H, sc, scalp(H, th, ph, sc), new THREE.Vector3(JsMath.sin(ph) * .3, -.55, 1), new GrowOpts { len = H * (.42 + R() * .12), steps = 5, gravity = .5, @out = 1.05, thick = .02 }, R);
                        add(pts, H * .065, new LockOpts { tip = .3, segs = 7 });
                    }
                    // a copfok külön csoportban: rugóznak
                    group.userData["pigtails"] = new List<JsObj>();
                    new List<double> { -1, 1 }.forEach((s, si) =>
                    {
                        var pg = new THREE.Group(); pg.position.copy(ties[si]); group.add(pg);
                        var tg = new List<THREE.BufferGeometry>();
                        for (int i = 0; i < 46; i++)
                        {
                            double a = R() * JsMath.PI * 2, r0 = H * .06 * R();
                            var root = new THREE.Vector3(JsMath.cos(a) * r0, JsMath.sin(a) * r0 * .6, JsMath.sin(a) * r0);
                            var pts = new List<THREE.Vector3> { root };
                            var p = root.clone(); var L = H * (1.05 + R() * .35);
                            for (int k = 1; k <= 8; k++) { var t = k / 8.0; p = p.clone().add(new THREE.Vector3(s * H * .07 * (1 - t) + (R() - .5) * H * .03, -L / 8, (R() - .5) * H * .03 + JsMath.sin(t * 5 + a) * H * .01)); pts.push(p); }
                            tg.push(lockGeometry(pts, H * .06, new LockOpts { phase = R(), tip = .15, segs = 10 }));
                        }
                        var m = new THREE.Mesh(mergeGeometries(tg), hairMat); m.castShadow = true;
                        if (m.userData == null) m.userData = new JsObj();
                        m.userData["customDepthMaterial"] = windDepth("hair"); // BR2-TODO: customDepthMaterial – a rétegben nincs; a „BR2/05bz/Wind” ShadowCaster passza mozgatja az árnyékot
                        pg.add(m);
                        var tie = new THREE.Mesh(new THREE.TorusGeometry(H * .085, H * .04, 10, 22), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = opts.tieColor ?? "#2E7565", roughness = .35, clearcoat = .6 }));
                        tie.rotation.x = JsMath.PI / 2; tie.position.y = -H * .05; pg.add(tie);
                        var bead = new THREE.Mesh(new THREE.SphereGeometry(H * .07, 16, 12), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#E8B84A", roughness = .25, clearcoat = 1 })); bead.position.set(0, -H * .02, H * .08); pg.add(bead);
                        ((List<JsObj>)group.userData["pigtails"]).push(JsObj.of("g", pg, "s", s));
                    });
                }
                else if (style == "konty")
                { // nagymama: konty + elszabadult tincsek
                    cap(JsMath.PI * .55, JsMath.PI * .24, 1, JsMath.PI * .62);
                    var bun = new THREE.Vector3(0, H * .78, -H * .62);
                    var N = opts.count ?? 220;
                    for (int i = 0; i < N; i++)
                    {
                        var ph = (R() * 2 - 1) * JsMath.PI; var th = .06 + R() * (JsMath.abs(ph) < 1 ? .45 : 1.35);
                        var root = scalp(H, th, ph, sc);
                        var pts = grow(H, sc, root, bun.clone().sub(root), new GrowOpts { len = root.distanceTo(bun) * 1.1, steps = 7, gravity = -.05, toward = bun, towardK = .6, @out = 1.03, thick = .02, curl = .05 }, R);
                        add(pts, H * .05, new LockOpts { tip = .45, segs = 8, radial = 4 });
                    }
                    // a konty: körbe tekert tincsek
                    for (int i = 0; i < 46; i++)
                    {
                        var pts = new List<THREE.Vector3>(); double r0 = H * (.16 + R() * .14), a0 = R() * JsMath.PI * 2, tilt = (R() - .5) * .8;
                        for (int k = 0; k <= 10; k++) { var a = a0 + k / 10.0 * JsMath.PI * 1.6; pts.push(new THREE.Vector3(JsMath.cos(a) * r0, JsMath.sin(a) * r0 * .55 + tilt * r0 * JsMath.cos(a), JsMath.sin(a) * r0 * .8).add(bun)); }
                        add(pts, H * .07, new LockOpts { tip = .4, segs = 14, still = true });
                    }
                    // laza, szélben lebegő tincsek a halántéknál és tarkón
                    for (int i = 0; i < 14; i++)
                    {
                        double s = i % 2 != 0 ? 1 : -1; double ph = s * (1.1 + R() * 1.4), th = .7 + R() * .6;
                        var pts = grow(H, sc, scalp(H, th, ph, sc), new THREE.Vector3(s * .3, -1, -.1), new GrowOpts { len = H * (.5 + R() * .45), steps = 6, gravity = .4, wave = 2.5, waveAmp = .6, @out = 1.04, thick = .03, curl = .2 }, R);
                        add(pts, H * .022, new LockOpts { tip = .1, segs = 10, radial = 4 });
                    }
                }
                else if (style == "oldalt-ritkas")
                { // nagypapa: kopasz fejtető, oldalt-hátul ősz koszorú
                    var N = opts.count ?? 260;
                    for (int i = 0; i < N; i++)
                    {
                        var ph = (R() * 2 - 1) * JsMath.PI;
                        if (JsMath.abs(ph) < 1.15) continue;
                        var th = .95 + R() * .7;
                        var root = scalp(H, th, ph, sc);
                        var n = root.clone().normalize();
                        var dir = n.multiplyScalar(.6).add(new THREE.Vector3(0, -.6, -.25)).add(new THREE.Vector3(R() - .5, R() - .3, R() - .5).multiplyScalar(.8));
                        var pts = grow(H, sc, root, dir, new GrowOpts { len = H * (.18 + R() * .2), steps = 4, gravity = .2, curl = .9, @out = 1.02, thick = .06 }, R);
                        add(pts, H * (.04 + R() * .02), new LockOpts { tip = .25, segs = 6, radial = 4 });
                    }
                    // néhány szálas, szélben felálló szál a fejtetőn
                    for (int i = 0; i < 9; i++)
                    {
                        double ph = (R() - .5) * 1.4, th = .1 + R() * .3;
                        var root = scalp(H, th, ph, sc);
                        var pts = grow(H, sc, root, root.clone().normalize().add(new THREE.Vector3(.2, .6, -.5)), new GrowOpts { len = H * (.28 + R() * .2), steps = 5, gravity = .15, curl = .5, @out = 1.0, lift = .0 }, R);
                        add(pts, H * .012, new LockOpts { tip = .2, segs = 8, radial = 3 });
                    }
                }
                else if (style == "fursi")
                { // § figurák: kis tincs/kunkor a fej tetején
                    for (int i = 0; i < 18; i++)
                    {
                        var pts = new List<THREE.Vector3>(); double a0 = R() * 6.28, r0 = H * (.25 + R() * .15);
                        for (int k = 0; k <= 10; k++) { double t = k / 10.0, a = a0 + t * 4.2; pts.push(new THREE.Vector3(JsMath.cos(a) * r0 * (1 - t * .5) + (R() - .5) * .002, H * 1.0 + t * H * .55, JsMath.sin(a) * r0 * (1 - t * .5))); }
                        add(pts, H * .06, new LockOpts { tip = .2, segs = 14 });
                    }
                }

                if (geos.Count > 0)
                {
                    var m = new THREE.Mesh(mergeGeometries(geos), hairMat);
                    m.castShadow = true; m.receiveShadow = true;
                    if (m.userData == null) m.userData = new JsObj();
                    m.userData["customDepthMaterial"] = windDepth("hair", opts.amp ?? 1); // BR2-TODO: customDepthMaterial – a rétegben nincs; a „BR2/05bz/Wind” ShadowCaster passza mozgatja az árnyékot
                    group.add(m); group.userData["locks"] = m;
                }
                group.userData["material"] = hairMat; group.userData["cap"] = capMat;
                return group;
            }

            // return { buildHair, lockGeometry, rng };
        }

        // ==================================================================================================
        // const HANDM = (() => { … })();
        // ==================================================================================================
        public static class HANDM
        {

            /* ==========================================================================
               hands.js – ötujjú kéz ízületekkel (ujjanként 3 perc, hüvelykujj 3),
               körmökkel, tenyér-párnával és lágyan átúszó kéztartásokkal.
               ========================================================================== */

            /// Egy kéztartás alakja.
            public sealed class Pose : JsObj
            {
                public double[][] f;
                public double spread;
                public double[] t;
                public double opp, abd;
                /// JSON.parse(JSON.stringify(póz)) – mély másolat.
                public Pose clone()
                {
                    var r = new Pose { spread = spread, opp = opp, abd = abd, t = (double[])t.Clone(), f = new double[f.Length][] };
                    for (int i = 0; i < f.Length; i++) r.f[i] = (double[])f[i].Clone();
                    return r;
                }
            }

            static Pose P(double[][] f, double spread, double[] t, double opp, double abd) => new Pose { f = f, spread = spread, t = t, opp = opp, abd = abd };
            static double[] A(params double[] v) => v;

            /* Kéztartások: ujjanként [tő, közép, vég] hajlítás (radián), szétterpesztés,
               hüvelykujj: [tő, közép, vég] + szembefordítás (opp) + távolítás (abd) */
            public static readonly Dictionary<string, Pose> POSES = new Dictionary<string, Pose>
            {
                ["laza"] = P(new[] { A(.22, .3, .2), A(.28, .36, .24), A(.34, .42, .28), A(.42, .5, .32) }, .05, A(.15, .2, .15), .35, .25),
                ["nyitott"] = P(new[] { A(.02, .04, .02), A(.0, .03, .02), A(.03, .05, .03), A(.06, .08, .05) }, .2, A(0, .02, .05), .05, .7),
                ["mutat"] = P(new[] { A(0, .02, 0), A(1.35, 1.55, 1.1), A(1.4, 1.55, 1.1), A(1.45, 1.5, 1.1) }, 0, A(.5, .7, .5), .8, .2),
                ["okol"] = P(new[] { A(1.45, 1.6, 1.15), A(1.5, 1.6, 1.15), A(1.5, 1.6, 1.15), A(1.5, 1.55, 1.1) }, 0, A(.6, .7, .6), 1, .1),
                ["fog"] = P(new[] { A(1.05, 1.05, .7), A(1.1, 1.05, .7), A(1.15, 1.05, .7), A(1.2, 1.0, .7) }, 0, A(.35, .45, .35), .9, .35),
                ["csippent"] = P(new[] { A(.65, .6, .35), A(.8, .7, .4), A(1.25, 1.3, .9), A(1.35, 1.35, .95) }, 0, A(.45, .4, .3), 1.1, .3),
                ["lapos"] = P(new[] { A(0, 0, 0), A(0, 0, 0), A(0, 0, 0), A(0, 0, 0) }, 0, A(0, .05, .05), .15, .15),
                ["tal"] = P(new[] { A(.15, .1, .05), A(.12, .1, .05), A(.15, .12, .06), A(.2, .14, .08) }, .1, A(.1, .1, .1), .3, .45)
            };

            static THREE.Material NAIL_MAT = null;

            /// Ujj: a tő-csoport és a három ízület.
            public sealed class HandFinger : JsObj
            {
                public THREE.Group @base;
                public List<THREE.Group> joints;
            }

            public class Hand : JsObj
            {
                public double s;
                public THREE.Group group;
                public Pose cur, tgt;
                public List<HandFinger> fingers;
                public THREE.Group thumbBase;
                public List<THREE.Group> thumb;
                public string poseName;

                /**
                 * s: -1 = a szereplő jobb keze (−x oldalon), +1 = bal keze (+x)
                 * size: tenyérhossz (m), skin: anyag
                 */
                public Hand(double s, double size, THREE.Material skin, JsObj opts = null)
                {
                    if (opts == null) opts = new JsObj();
                    this.s = s; this.group = new THREE.Group();
                    this.cur = POSES["laza"].clone(); this.tgt = POSES["laza"];
                    double L = size, W = size * .92, T = size * .36;
                    var skinM = skin;
                    NAIL_MAT = NAIL_MAT ?? new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#f6d6cc", roughness = .2, clearcoat = 1, clearcoatRoughness = .2 });
                    var nailM = opts.Get<THREE.Material>("nail") ?? NAIL_MAT;
                    THREE.Mesh mk(THREE.BufferGeometry geo, THREE.Material mat, THREE.Object3D parent_, THREE.Vector3 p = null, double[] sc = null) { var m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; if (p != null) m.position.copy(p); if (sc != null) m.scale.set(sc[0], sc[1], sc[2]); parent_.add(m); return m; }
                    var SPH = new THREE.SphereGeometry(1, 24, 16);
                    // csukló és tenyér
                    mk(new THREE.CapsuleGeometry(T * .62, size * .16, 6, 14), skinM, this.group, new THREE.Vector3(0, -size * .05, 0), new double[] { 1, 1, W / T * .5 });
                    var palm = mk(SPH, skinM, this.group, new THREE.Vector3(0, -L * .46, 0), new double[] { T * .5, L * .52, W * .5 });
                    // tenyér-párna és kézhát íve
                    mk(SPH, skinM, this.group, new THREE.Vector3(-s * T * .12, -L * .62, -W * .12), new double[] { T * .34, L * .3, W * .32 });
                    mk(SPH, skinM, this.group, new THREE.Vector3(-s * T * .1, -L * .45, W * .27), new double[] { T * .36, L * .28, W * .2 }); // hüvelykpárna
                    // ujjak: mutató, középső, gyűrűs, kis
                    var lens = new List<double> { .98, 1.08, 1.0, .8 }.map(k => k * L * .78);
                    var rad = new List<double> { .098, .104, .097, .085 }.map(k => k * L);
                    var zs = new List<double> { .33, .11, -.11, -.32 }.map(k => k * W);
                    this.fingers = new List<HandFinger>();
                    for (int i = 0; i < 4; i++)
                    {
                        var @base = new THREE.Group(); @base.position.set(0, -L * .9 + JsMath.abs(zs[i]) * .25, zs[i]); this.group.add(@base);
                        var segL = new List<double> { .44, .31, .25 }.map(k => k * lens[i]);
                        THREE.Object3D parent = @base; var joints = new List<THREE.Group>();
                        for (int k = 0; k < 3; k++)
                        {
                            var j = new THREE.Group(); if (k > 0) j.position.y = -segL[k - 1]; parent.add(j); joints.push(j);
                            var r = rad[i] * (1 - k * .12);
                            mk(new THREE.CapsuleGeometry(r, JsMath.max(.001, segL[k] - r * .6), 6, 12), skinM, j, new THREE.Vector3(0, -segL[k] / 2, 0), new double[] { k == 0 ? 1.05 : 1, 1, 1 });
                            if (k == 2) mk(SPH, nailM, j, new THREE.Vector3(s * r * .78, -segL[k] * .62, 0), new double[] { r * .32, r * .75, r * .72 }); // köröm (kézhát felől)
                            parent = j;
                        }
                        this.fingers.push(new HandFinger { @base = @base, joints = joints });
                    }
                    // hüvelykujj
                    var tb = new THREE.Group(); tb.position.set(-s * T * .05, -L * .3, W * .44); this.group.add(tb);
                    this.thumbBase = tb;
                    var tl = new List<double> { .42, .34, .28 }.map(k => k * L * .78); var tr = L * .135;
                    THREE.Object3D tparent = tb; var tj = new List<THREE.Group>(); // (JS: parent)
                    for (int k = 0; k < 3; k++)
                    {
                        var j = new THREE.Group(); if (k > 0) j.position.y = -tl[k - 1]; tparent.add(j); tj.push(j);
                        var r = tr * (1 - k * .1);
                        mk(new THREE.CapsuleGeometry(r, JsMath.max(.001, tl[k] - r * .6), 6, 12), skinM, j, new THREE.Vector3(0, -tl[k] / 2, 0), new double[] { k == 0 ? 1.25 : 1, 1, 1 });
                        if (k == 2) mk(SPH, nailM, j, new THREE.Vector3(s * r * .75, -tl[k] * .6, r * .1), new double[] { r * .33, r * .75, r * .75 });
                        tparent = j;
                    }
                    this.thumb = tj;
                    this.apply(1);
                }

                public Hand set(string name) { this.tgt = POSES.get(name ?? "") ?? POSES["laza"]; this.poseName = name; return this; }

                public void apply(double k)
                {
                    Pose c = this.cur, t = this.tgt; var s = this.s;
                    for (int i = 0; i < 4; i++) for (int j = 0; j < 3; j++) c.f[i][j] += (t.f[i][j] - c.f[i][j]) * k;
                    for (int j = 0; j < 3; j++) c.t[j] += (t.t[j] - c.t[j]) * k;
                    c.spread += (t.spread - c.spread) * k; c.opp += (t.opp - c.opp) * k; c.abd += (t.abd - c.abd) * k;
                    // ujjak: hajlítás a tenyér felé (−s·x), szétterpesztés z irányban
                    this.fingers.forEach((F, i) =>
                    {
                        F.@base.rotation.x = (1.5 - i) * c.spread * .55;
                        F.joints.forEach((j, kk) => { j.rotation.z = -s * c.f[i][kk]; });
                    });
                    // hüvelykujj: előre-lefelé áll, szembefordítás a tenyér elé
                    var tb = this.thumbBase;
                    tb.rotation.set(-.55 - c.abd * .65, -s * c.opp * .9, -s * (.25 + c.opp * .55));
                    this.thumb.forEach((j, kk) => { j.rotation.z = -s * c.t[kk] * (kk == 0 ? .6 : 1); });
                }

                public void update(double dt, double idleT = 0)
                {
                    var k = 1 - JsMath.exp(-dt * 10);
                    this.apply(k);
                    // apró élő ujjmozgás
                    if (this.poseName == "laza" || !Js.truthy(this.poseName)) this.fingers.forEach((F, i) => { F.joints[0].rotation.z += -this.s * JsMath.sin(idleT * 1.3 + i * .8) * .025; });
                }
            }

            // return { Hand, POSES };
        }

        // ==================================================================================================
        // const FACEM = (() => {   – a darab határán félbevágva: a folytatás a 2. darabban (partial)
        // ==================================================================================================
        public static partial class FACEM
        {

            /* ==========================================================================
               face.js – kidolgozott arc: formázott koponya, szemek írisz-textúrával és
               szaruhártya-csillanással, fel- és alsó szemhéj szempillasorral, mozgó
               szemöldök (belső/külső vég), alakítható ajkak, fogak, nyelv, állkapocs,
               arcpofa-emelés, nasolabiális redő, szarkalábak, pír, guruló könnyek.
               ========================================================================== */


            public static THREE.Vector3 V(double x, double y, double z) => new THREE.Vector3(x, y, z);
            public static double damp(double x, double y, double lambda, double dt) => THREE.MathUtils.damp(x, y, lambda, dt);
            public static double clamp(double v, double a, double b) => THREE.MathUtils.clamp(v, a, b);
            public static double lerp(double x, double y, double t) => THREE.MathUtils.lerp(x, y, t);

            /// Egy arckifejezés paraméterei.
            public sealed class Expr : JsObj
            {
                public double bi, bo, bs, lu, ld, ch, sm, op, wd, tt, tear, blush, tilt, asym, pk;
            }

            static Expr X(double bi, double bo, double bs, double lu, double ld, double ch, double sm, double op, double wd, double tt, double tear, double blush, double tilt, double asym, double pk)
                => new Expr { bi = bi, bo = bo, bs = bs, lu = lu, ld = ld, ch = ch, sm = sm, op = op, wd = wd, tt = tt, tear = tear, blush = blush, tilt = tilt, asym = asym, pk = pk };

            /* ---------- Arckifejezések ---------- */
            // bi: belső szemöldök fel(+)/le(−), bo: külső vég, bs: összehúzás (harag), lu: felső szemhéj (0 nyitott, 1 csukott),
            // ld: alsó szemhéj emelés, ch: arcpofa emelés, sm: szájzug (+ mosoly), op: szájnyitás, wd: szélesség, tt: fogak,
            // tear, blush, tilt, asym (egyoldalú szemöldök), pk: csücsörítés
            public static readonly Dictionary<string, Expr> EXPR = new Dictionary<string, Expr>
            {
                //                         bi    bo    bs    lu    ld    ch   sm    op   wd    tt  tear blush tilt asym pk
                ["semleges"] = X(0, 0, 0, .12, .05, 0, .05, 0, 1, 0, 0, .25, 0, 0, 0),
                ["vidam"] = X(.06, .02, 0, .1, .3, .6, .75, .12, 1.08, .7, 0, .55, .02, 0, 0),
                ["nevet"] = X(.18, .08, 0, .38, .55, 1, 1, .75, 1.18, 1, 0, .85, .08, 0, 0),
                ["megkonnyebbult"] = X(.12, -.05, 0, .5, .35, .4, .5, .04, 1, .2, 0, .45, -.06, 0, 0),
                ["aggodo"] = X(.45, -.1, .35, .08, .1, 0, -.25, .06, .82, 0, 0, .15, .05, 0, .25),
                ["szomoru"] = X(.55, -.25, .3, .38, .1, 0, -.75, .03, .9, 0, 1, .3, -.1, 0, .1),
                ["meglepett"] = X(.65, .55, 0, -.18, 0, .1, 0, .65, .7, .3, 0, .3, 0, 0, .45),
                ["gondolkodo"] = X(.15, .2, .1, .3, .2, .1, .1, 0, .78, 0, 0, .2, .12, 1, .3),
                ["hatarozott"] = X(-.22, .05, .4, .25, .25, .1, .12, 0, .95, 0, 0, .2, 0, 0, 0),
                ["duhos"] = X(-.5, .2, 1, .3, .4, .25, -.5, .2, 1.05, .9, 0, .7, -.04, 0, 0),
                ["nyugodt"] = X(.05, 0, 0, .42, .2, .15, .22, 0, .95, 0, 0, .25, .04, 0, 0),
                ["egyutterzo"] = X(.38, -.08, .15, .28, .25, .3, .32, 0, .95, 0, 0, .4, .14, 0, .1)
            };
            public static readonly Dictionary<string, string> EXPR_NAMES = new Dictionary<string, string> { ["nyugodt"] = "Nyugodt", ["vidam"] = "Vidám", ["nevet"] = "Nevet", ["megkonnyebbult"] = "Megkönnyebbült", ["egyutterzo"] = "Együttérző", ["aggodo"] = "Aggódó", ["szomoru"] = "Szomorú", ["meglepett"] = "Meglepett", ["gondolkodo"] = "Gondolkodó", ["hatarozott"] = "Határozott", ["duhos"] = "Dühös", ["semleges"] = "Semleges" };

            /* ---------- Írisz textúra (radiális szálak, sötét peremgyűrű) ---------- */
            public static readonly Dictionary<string, THREE.Texture> IRIS_CACHE = new Dictionary<string, THREE.Texture>();
            /// function irisTexture(hex) { – a törzse a 2. darabban folytatódik (C# 9 kiterjesztett partial metódus).
            public static partial THREE.Texture irisTexture(string hex);
        }
    }
}
