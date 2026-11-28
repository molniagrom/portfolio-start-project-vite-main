const vertexSource = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const fragmentSource = `
precision mediump float;
varying vec2 v_uv;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
uniform float u_dark;
void main() {
    vec2 cloth = v_uv;
    cloth.x *= u_resolution.x / max(u_resolution.y, 1.0);
    cloth += u_pointer * vec2(0.22, 0.13);
    float warp = sin(cloth.y * 2.6 + cloth.x * 0.7 + u_time * 0.16) * 0.65;
    warp += sin(cloth.y * 5.0 - cloth.x * 1.2 - u_time * 0.11) * 0.22;
    float phase = cloth.x * 5.8 + cloth.y * 1.8 + warp * 2.8;
    phase += u_pointer.x * sin(cloth.y * 3.0) * 0.65;
    float fold = 0.5 + 0.5 * sin(phase);
    float sheen = pow(fold, 7.0);
    float secondary = 0.5 + 0.5 * sin(phase * 2.0 + warp);
    vec2 lightPosition = vec2(0.5) + u_pointer * vec2(0.32, 0.28);
    float cursorLight = exp(-dot(v_uv - lightPosition, v_uv - lightPosition) * 5.0);
    float edge = smoothstep(0.0, 0.45, abs(v_uv.x - 0.5));
    float strength = 0.68 + edge * 0.32;
    vec3 dark = vec3(0.075, 0.085, 0.12);
    dark += vec3(0.09, 0.12, 0.22) * fold * strength;
    dark += vec3(0.17, 0.22, 0.38) * sheen * (0.55 + cursorLight * 0.45) * strength;
    dark += vec3(0.025, 0.035, 0.065) * secondary;
    vec3 light = mix(vec3(0.95, 0.97, 0.99), vec3(0.76, 0.82, 0.94), (fold * 0.35 + sheen * 0.3) * strength);
    gl_FragColor = vec4(mix(light, dark, u_dark), 1.0);
}`;

export const createSilkRenderer = (canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("webgl", {alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power"});
    if (!context) return null;
    const shaders: WebGLShader[] = [];
    const program = context.createProgram();
    const buffer = context.createBuffer();
    const dispose = () => {
        if (buffer) context.deleteBuffer(buffer);
        if (program) context.deleteProgram(program);
        shaders.forEach((shader) => context.deleteShader(shader));
    };

    try {
        if (!program || !buffer) throw new Error("WebGL resources unavailable");
        for (const [type, source] of [[context.VERTEX_SHADER, vertexSource], [context.FRAGMENT_SHADER, fragmentSource]] as const) {
            const shader = context.createShader(type);
            if (!shader) throw new Error("Shader unavailable");
            shaders.push(shader);
            context.shaderSource(shader, source);
            context.compileShader(shader);
            if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) throw new Error("Shader compilation failed");
            context.attachShader(program, shader);
        }
        context.linkProgram(program);
        if (!context.getProgramParameter(program, context.LINK_STATUS)) throw new Error("Shader linking failed");
        context.useProgram(program);
        context.bindBuffer(context.ARRAY_BUFFER, buffer);
        context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), context.STATIC_DRAW);
        const position = context.getAttribLocation(program, "a_position");
        context.enableVertexAttribArray(position);
        context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);
        const resolution = context.getUniformLocation(program, "u_resolution");
        const pointer = context.getUniformLocation(program, "u_pointer");
        const time = context.getUniformLocation(program, "u_time");
        const dark = context.getUniformLocation(program, "u_dark");

        return {
            render: (elapsed: number, pointerX: number, pointerY: number) => {
                context.viewport(0, 0, canvas.width, canvas.height);
                context.uniform2f(resolution, canvas.width, canvas.height);
                context.uniform2f(pointer, pointerX, pointerY);
                context.uniform1f(time, elapsed);
                context.uniform1f(dark, document.documentElement.dataset.theme === "light" ? 0 : 1);
                context.drawArrays(context.TRIANGLE_STRIP, 0, 4);
            },
            dispose,
        };
    } catch {
        dispose();
        return null;
    }
};
